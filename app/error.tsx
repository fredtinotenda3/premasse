"use client";

// app/error.tsx — branded error boundary for any route segment that throws.

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app/error]", error);
  }, [error]);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#041f19] px-6 py-24">
      <div className="pointer-events-none absolute left-[-5%] top-[-10%] h-[500px] w-[500px] rounded-full bg-[#C9A84C]/10 blur-3xl" />

      <div className="relative z-10 max-w-xl text-center" role="alert">
        <p className="mb-6 font-body text-xs font-semibold uppercase tracking-[0.3em] text-[#C9A84C]">
          Something went wrong
        </p>

        <h1 className="mb-6 font-display text-4xl leading-tight text-white sm:text-5xl">
          We hit an unexpected problem
        </h1>

        <p className="mb-10 font-body leading-relaxed text-white/70">
          This is on our side, not yours. Please try again. If it keeps
          happening, contact us and quote the reference below.
        </p>

        {error.digest && (
          <p className="mb-8 font-mono text-xs text-white/40">
            Reference: {error.digest}
          </p>
        )}

        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-xl bg-[#C9A84C] px-8 py-4 font-body text-sm font-semibold uppercase tracking-[0.18em] text-[#041f19] transition-transform hover:-translate-y-0.5"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-xl border border-[#C9A84C]/40 px-8 py-4 text-center font-body text-sm uppercase tracking-[0.18em] text-white transition-colors hover:text-[#C9A84C]"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
