// app/not-found.tsx — branded 404 page.

import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#041f19] px-6 py-24">
      <div className="pointer-events-none absolute right-[-5%] top-[-10%] h-[500px] w-[500px] rounded-full bg-[#C9A84C]/10 blur-3xl" />

      <div className="relative z-10 max-w-xl text-center">
        <p className="mb-6 font-body text-xs font-semibold uppercase tracking-[0.3em] text-[#C9A84C]">
          Error 404
        </p>

        <h1 className="mb-6 font-display text-5xl leading-tight text-white sm:text-6xl">
          We couldn&apos;t find that page
        </h1>

        <p className="mb-10 font-body leading-relaxed text-white/70">
          The page may have moved or the link may be incorrect. You can head
          back home, browse our services, or contact us and we&apos;ll point
          you in the right direction.
        </p>

        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="rounded-xl bg-[#C9A84C] px-8 py-4 text-center font-body text-sm font-semibold uppercase tracking-[0.18em] text-[#041f19] transition-transform hover:-translate-y-0.5"
          >
            Back to home
          </Link>
          <Link
            href="/services"
            className="rounded-xl border border-[#C9A84C]/40 px-8 py-4 text-center font-body text-sm uppercase tracking-[0.18em] text-white transition-colors hover:text-[#C9A84C]"
          >
            View services
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-white/15 px-8 py-4 text-center font-body text-sm uppercase tracking-[0.18em] text-white/70 transition-colors hover:text-white"
          >
            Contact us
          </Link>
        </div>
      </div>
    </main>
  );
}
