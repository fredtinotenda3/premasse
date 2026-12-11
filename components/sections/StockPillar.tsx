import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BadgeCheck, FileBarChart2, Scale } from "lucide-react";
import { STOCK_SERVICES } from "@/lib/stock-services";
import { whatsappLink } from "@/lib/contact";

const OUTCOMES = [
  { icon: Scale, text: "Independent of your own team, so results carry weight" },
  { icon: FileBarChart2, text: "Variance and shrinkage findings in a clear report" },
  { icon: BadgeCheck, text: "Signed count sheets and certification for your auditors" },
];

export default function StockPillar() {
  return (
    <section
      className="relative overflow-hidden bg-[#041f19] py-28"
      aria-labelledby="stock-heading"
    >
      <div className="pointer-events-none absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:px-12">
        {/* Image */}
        <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
          <Image
            src="/images/services/stock-taking.webp"
            alt="Premasse stock count in progress: count sheets, scanner and inventory summary in a warehouse"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        {/* Copy */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <div className="h-px w-10 bg-gold" />
            <span className="font-body text-xs font-medium uppercase tracking-[0.25em] text-gold">
              Stock-taking &amp; inventory
            </span>
          </div>

          <h2
            id="stock-heading"
            className="mb-6 font-display leading-[1.08] text-white"
            style={{ fontSize: "clamp(2rem, 3.8vw, 3.4rem)" }}
          >
            Stock counts and audits{" "}
            <em className="text-gold">you can put your name to.</em>
          </h2>

          <p className="mb-8 max-w-xl font-body leading-relaxed text-white/70">
            Independent counts, reconciliations, loss investigations and
            year-end verification for auditors, warehouses, factories and
            retailers across Zimbabwe.
          </p>

          <ul className="mb-9 space-y-4">
            {OUTCOMES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-gold/10 text-gold">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-body text-sm leading-relaxed text-white/80">
                  {text}
                </span>
              </li>
            ))}
          </ul>

          <div className="mb-9 flex flex-wrap gap-2">
            {STOCK_SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="rounded-full border border-white/15 px-3.5 py-1.5 font-body text-xs text-white/70 transition-colors hover:border-gold/60 hover:text-gold"
              >
                {s.name}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/stock-taking"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C9A84C] px-8 py-4 font-body text-sm font-semibold uppercase tracking-[0.18em] text-[#041f19] transition-transform hover:-translate-y-0.5"
            >
              Explore stock-taking
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink("Hello Premasse, I'd like a stock count or audit.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-white/20 px-8 py-4 font-body text-sm uppercase tracking-[0.18em] text-white/85 transition-colors hover:border-gold hover:text-gold"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
