// lib/request-access.ts
// Proof-of-possession for anonymous (not-yet-claimed) service requests.
//
// Problem: a request submitted without an account has userId = null, and
// upload/view used to be open to anyone who knew its id. The id is a CUID —
// not guessable, but it travels in URLs and emails.
//
// Fix: when an anonymous request is created, the creating browser receives a
// signed, httpOnly cookie for that request. Upload and document-view on an
// unclaimed request require that cookie (or an admin session). Once the
// request is linked to an account, normal owner/admin checks apply instead.
// No client-side changes are needed: the follow-up upload calls are
// same-origin fetches, so the cookie is sent automatically.

import { createHmac, timingSafeEqual } from "crypto";
import type { NextRequest, NextResponse } from "next/server";

const COOKIE_PREFIX = "pm_rq_";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

function secret(): string | null {
  return process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET ?? null;
}

function sign(requestId: string): string | null {
  const key = secret();
  if (!key) return null;
  return createHmac("sha256", key).update(`request-access:${requestId}`).digest("hex");
}

export function setRequestAccessCookie(res: NextResponse, requestId: string): void {
  const token = sign(requestId);
  if (!token) {
    console.error("[request-access] AUTH_SECRET is not set; cannot issue access cookie.");
    return;
  }
  res.cookies.set(`${COOKIE_PREFIX}${requestId}`, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/api",
    maxAge: MAX_AGE_SECONDS,
  });
}

export function hasRequestAccessCookie(req: NextRequest, requestId: string): boolean {
  const provided = req.cookies.get(`${COOKIE_PREFIX}${requestId}`)?.value;
  const expected = sign(requestId);
  if (!provided || !expected) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
