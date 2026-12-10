// middleware.ts
// Route protection + rate limiting for public / abuse-prone endpoints.
// Rate limiting lives in lib/rate-limit.ts (Upstash-backed in production).

import { auth } from "@/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import type { Session } from "next-auth";
import { findRule, getClientIp, isRateLimited } from "@/lib/rate-limit";

// ─── Main middleware ─────────────────────────────────────────────────────────

export default auth(async (req: NextRequest & { auth: Session | null }) => {
  const { pathname } = req.nextUrl;
  const session      = req.auth;
  const isAuthed     = !!session?.user;
  const role         = session?.user?.role;

  // ── Rate limiting (before auth checks) ────────────────────────────────────
  const rule = findRule(pathname, req.method);
  if (rule) {
    const ip = getClientIp(req.headers);
    if (await isRateLimited(ip, rule)) {
      console.warn(`[proxy] Rate limit exceeded (${rule.name}) for ${pathname}`);
      return new NextResponse(
        JSON.stringify({ success: false, error: "Too many requests. Please try again later." }),
        { status: 429, headers: { "Content-Type": "application/json", "Retry-After": String(rule.windowSec) } }
      );
    }
  }

  // ── Admin dashboard ────────────────────────────────────────────────────────
  if (pathname.startsWith("/dashboard")) {
    if (!isAuthed) {
      const url = new URL("/login", req.url);
      url.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(url);
    }
    if (role !== "ADMIN") {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }
  
  // ── Client portal ──────────────────────────────────────────────────────────
  if (pathname.startsWith("/portal") && 
      !pathname.startsWith("/portal/login") && 
      !pathname.startsWith("/portal/register") && 
      !pathname.startsWith("/portal/verify")) {
    
    if (!isAuthed) {
      const url = new URL("/portal/login", req.url);
      url.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(url);
    }
    // Admins can't use the client portal (they have the dashboard)
    if (role !== "CLIENT") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }
  
  // ── Redirect authenticated users away from auth pages ─────────────────────
  if (pathname === "/login" && isAuthed && role === "ADMIN") {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }
  if (pathname === "/portal/login" && isAuthed && role === "CLIENT") {
    const callbackUrl = req.nextUrl.searchParams.get("callbackUrl") ?? "/portal";
    return NextResponse.redirect(new URL(callbackUrl, req.url));
  }
  
  return NextResponse.next();
});

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/portal/:path*",
    "/login",
    "/api/requests",
    "/api/contact",
    "/api/portal/register",
    "/api/upload",
    "/api/auth/callback/credentials",
    "/api/auth/signin/email",
    "/api/payments/:id/poll-status",
  ],
};