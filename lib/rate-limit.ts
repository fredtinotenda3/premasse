// lib/rate-limit.ts
// Rate limiting for public / abuse-prone endpoints.
//
// Production: Upstash Redis (set UPSTASH_REDIS_REST_URL and
// UPSTASH_REDIS_REST_TOKEN). The counter is shared across all serverless
// instances, so the limit actually holds on Vercel.
//
// Fallback (local dev, or Upstash not configured): per-process in-memory
// counter. This is best-effort only — on serverless each instance has its own
// memory — and a warning is logged once in production.
//
// Counters are keyed by IP *and* rule name, so a visitor who submits a form,
// then uploads several documents, does not exhaust a single shared budget.

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export type RateLimitRule = {
  /** Unique rule name — part of the counter key. */
  name: string;
  /** Max requests allowed per window. */
  limit: number;
  /** Window length in seconds. */
  windowSec: number;
  /** HTTP method this rule applies to (omit = all methods). */
  method?: string;
  /** Returns true if this rule applies to the pathname. */
  match: (pathname: string) => boolean;
};

export const RATE_LIMIT_RULES: RateLimitRule[] = [
  { name: "requests",   limit: 10, windowSec: 60,  method: "POST", match: (p) => p === "/api/requests" },
  { name: "contact",    limit: 5,  windowSec: 60,  method: "POST", match: (p) => p === "/api/contact" },
  { name: "register",   limit: 5,  windowSec: 60,  method: "POST", match: (p) => p === "/api/portal/register" },
  { name: "upload",     limit: 30, windowSec: 60,  method: "POST", match: (p) => p === "/api/upload" },
  // Brute-force protection for admin credential login and magic-link sends.
  // The login pages submit via Next.js server actions (a POST to the page
  // URL), which never touch /api/auth/*, so the page paths are matched too.
  { name: "login",      limit: 5,  windowSec: 60,  method: "POST", match: (p) => p === "/login" || p === "/api/auth/callback/credentials" },
  { name: "magic-link", limit: 5,  windowSec: 300, method: "POST", match: (p) => p === "/portal/login" || p === "/api/auth/signin/email" },
  // Public endpoint that triggers an outbound Paynow call per hit.
  { name: "pay-poll",   limit: 30, windowSec: 60,  method: "GET",  match: (p) => /^\/api\/payments\/[^/]+\/poll-status$/.test(p) },
];

export function findRule(pathname: string, method: string): RateLimitRule | null {
  return (
    RATE_LIMIT_RULES.find(
      (r) => r.match(pathname) && (!r.method || r.method === method)
    ) ?? null
  );
}

// ── Upstash (shared) ─────────────────────────────────────────────────────────

const upstashConfigured =
  !!process.env.UPSTASH_REDIS_REST_URL && !!process.env.UPSTASH_REDIS_REST_TOKEN;

const redis = upstashConfigured ? Redis.fromEnv() : null;
const limiters = new Map<string, Ratelimit>();

function getUpstashLimiter(rule: RateLimitRule): Ratelimit {
  let l = limiters.get(rule.name);
  if (!l) {
    l = new Ratelimit({
      redis: redis!,
      limiter: Ratelimit.slidingWindow(rule.limit, `${rule.windowSec} s`),
      prefix: `premasse:rl:${rule.name}`,
    });
    limiters.set(rule.name, l);
  }
  return l;
}

// ── In-memory fallback ───────────────────────────────────────────────────────

type Rec = { count: number; resetAt: number };
const memory = new Map<string, Rec>();
let lastSweep = 0;
let warned = false;

function memoryLimited(key: string, rule: RateLimitRule): boolean {
  const now = Date.now();

  // Lazy sweep (no setInterval — it keeps timers alive and is pointless on serverless).
  if (now - lastSweep > 5 * 60_000) {
    lastSweep = now;
    for (const [k, rec] of memory) if (now > rec.resetAt) memory.delete(k);
  }

  const rec = memory.get(key);
  if (!rec || now > rec.resetAt) {
    memory.set(key, { count: 1, resetAt: now + rule.windowSec * 1000 });
    return false;
  }
  if (rec.count >= rule.limit) return true;
  rec.count++;
  return false;
}

// ── Public API ───────────────────────────────────────────────────────────────

/** Returns true when the caller has exceeded the rule's limit. */
export async function isRateLimited(ip: string, rule: RateLimitRule): Promise<boolean> {
  if (redis) {
    try {
      const { success } = await getUpstashLimiter(rule).limit(ip);
      return !success;
    } catch (err) {
      // Fail open on a Redis outage rather than taking the site down.
      console.error("[rate-limit] Upstash error, falling back to memory:", err);
    }
  } else if (process.env.NODE_ENV === "production" && !warned) {
    warned = true;
    console.warn(
      "[rate-limit] UPSTASH_REDIS_REST_URL/TOKEN not set — using per-instance in-memory " +
      "limiting, which is NOT reliable on serverless. Configure Upstash for production."
    );
  }
  return memoryLimited(`${rule.name}:${ip}`, rule);
}

/** Best-effort client IP (Vercel sets x-forwarded-for / x-real-ip). */
export function getClientIp(headers: Headers): string {
  return (
    headers.get("x-real-ip") ??
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}
