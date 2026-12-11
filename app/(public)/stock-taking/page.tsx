// app/(public)/stock-taking/page.tsx
// Dedicated landing page for Premasse's stock-taking & inventory services.

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  ScanLine,
  Store,
  Warehouse,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { STOCK_SERVICES, type StockAudience } from "@/lib/stock-services";
import { whatsappLink } from "@/lib/contact";

export const revalidate = 3600;

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://premasse.net").replace(/\/+$/, "");

const TITLE = "Stock Counting, Audits & Inventory Verification in Zimbabwe";
const DESCRIPTION =
  "Independent stock counts, warehouse audits, reconciliations, loss investigations and year-end stock verification for auditors, warehouses and retailers across Zimbabwe.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "stock taking Zimbabwe",
    "stock count Harare",
    "inventory audit Zimbabwe",
    "year-end stock verification",
    "warehouse stock audit Zimbabwe",
    "stock reconciliation Zimbabwe",
    "shrinkage investigation",
  ],
  alternates: { canonical: "/stock-taking" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/stock-taking`,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Premasse Business Services",
    locale: "en_ZW",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const AUDIENCES: {
  key: StockAudience;
  icon: typeof Warehouse;
  title: string;
  text: string;
}[] = [
  {
    key: "auditors",
    icon: Building2,
    title: "Auditors & accountants",
    text: "Independent year-end stock verification and certification that supports your audit file.",
  },
  {
    key: "warehouses",
    icon: Warehouse,
    title: "Warehouses & factories",
    text: "Physical counts, reconciliation to your records, variance investigation and warehouse audits.",
  },
  {
    key: "retail",
    icon: Store,
    title: "Retail & distribution",
    text: "Store counts, inventory control assessments and investigations into shrinkage and loss.",
  },
];

const PROCESS = [
  "Plan & preparation",
  "Team briefing",
  "Stock count",
  "Data verification",
  "Reconciliation",
  "Reporting & certification",
];

const FAQS = [
  {
    q: "What does an independent stock count include?",
    a: "A planned, documented physical count of your inventory by a team independent of your own staff, verified against your records, with a count sheet and report you can rely on.",
  },
  {
    q: "Can you reconcile the count to our accounting or ERP records?",
    a: "Yes. Stock reconciliation compares the physical count with your accounting or ERP records and investigates any discrepancies.",
  },
  {
    q: "Do you provide stock verification for our auditors?",
    a: "Yes. Year-end stock verification and stock reporting and certification are provided so your auditors have credible, documented evidence of inventory on hand.",
  },
  {
    q: "How do I request a stock count?",
    a: "Submit the online request form or message us on WhatsApp. A ZIMRA-registered specialist responds within one business day to scope the work.",
  },
];

type StockRow = { name: string; slug: string; description: string | null };

async function getStockServices(): Promise<StockRow[]> {
  try {
    const rows = await prisma.service.findMany({
      where: { isActive: true, category: "STOCK_TAKING" },
      select: { name: true, slug: true, description: true },
      orderBy: { name: "asc" },
    });
    if (rows.length > 0) return rows;
  } catch (err) {
    console.error("[stock-taking] Failed to load services:", err);
  }
  return STOCK_SERVICES.map((s) => ({ name: s.name, slug: s.slug, description: null }));
}

export default async function StockTakingPage() {
  const services = await getStockServices();

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Stock counting, audits and inventory verification",
    serviceType: "Stock-taking and inventory services",
    description: DESCRIPTION,
    url: `${SITE_URL}/stock-taking`,
    areaServed: { "@type": "Country", name: "Zimbabwe" },
    provider: {
      "@type": "AccountingService",
      name: "Premasse Business Services",
      url: SITE_URL,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Stock-taking services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          url: `${SITE_URL}/services/${s.slug}`,
        },
      })),
    },
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const ld = (o: object) => JSON.stringify(o).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(serviceLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(faqLd) }} />

      <main className="bg-white">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#041f19] pb-24 pt-40">
          <div className="pointer-events-none absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-gold/10 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:px-12">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <div className="h-px w-10 bg-gold" />
                <span className="font-body text-xs font-medium uppercase tracking-[0.25em] text-gold">
                  Stock-taking &amp; inventory
                </span>
              </div>
              <h1
                className="mb-6 font-display leading-[1.05] text-white"
                style={{ fontSize: "clamp(2.3rem, 4.6vw, 4rem)" }}
              >
                Independent stock counts, audits{" "}
                <em className="text-gold">and verification.</em>
              </h1>
              <p className="mb-9 max-w-xl font-body leading-relaxed text-white/70">
                Accurate stock. Stronger business. We count, reconcile,
                investigate and certify inventory for auditors, warehouses,
                factories and retailers across Zimbabwe.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/request?service=physical-stock-counting"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C9A84C] px-8 py-4 font-body text-sm font-semibold uppercase tracking-[0.18em] text-[#041f19] transition-transform hover:-translate-y-0.5"
                >
                  Request a stock count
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

            <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
              <Image
                src="/images/services/stock-taking.webp"
                alt="Premasse stock count in progress: count sheets, scanner and inventory summary in a warehouse"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section className="py-24" aria-labelledby="audience-heading">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <h2
              id="audience-heading"
              className="mb-12 max-w-2xl font-display leading-[1.1] text-green-dark"
              style={{ fontSize: "clamp(1.9rem, 3.4vw, 3rem)" }}
            >
              Built for the people who <em className="text-gold">rely on the numbers.</em>
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {AUDIENCES.map(({ key, icon: Icon, title, text }) => (
                <div key={key} className="rounded-3xl border border-green-dark/10 bg-[#f7f4ee] p-8">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#062b22] text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mb-3 font-display text-xl text-green-dark">{title}</h3>
                  <p className="font-body text-sm leading-relaxed text-slate">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="bg-[#f7f4ee] py-24" aria-labelledby="services-heading">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <h2
              id="services-heading"
              className="mb-12 font-display leading-[1.1] text-green-dark"
              style={{ fontSize: "clamp(1.9rem, 3.4vw, 3rem)" }}
            >
              Stock-taking services
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group flex flex-col rounded-3xl border border-green-dark/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_20px_50px_rgba(6,43,34,0.10)]"
                >
                  <ScanLine className="mb-5 h-5 w-5 text-gold" aria-hidden="true" />
                  <h3 className="mb-2 font-display text-lg leading-snug text-green-dark">{s.name}</h3>
                  {s.description && (
                    <p className="mb-5 line-clamp-3 font-body text-sm leading-relaxed text-slate">
                      {s.description}
                    </p>
                  )}
                  <span className="mt-auto inline-flex items-center gap-2 font-body text-sm text-green-dark">
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5 text-gold transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-24" aria-labelledby="process-heading">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <div className="mb-12 flex items-center gap-3">
              <ClipboardCheck className="h-5 w-5 text-gold" aria-hidden="true" />
              <h2
                id="process-heading"
                className="font-display text-green-dark"
                style={{ fontSize: "clamp(1.9rem, 3.4vw, 3rem)" }}
              >
                How a stock count works
              </h2>
            </div>
            <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PROCESS.map((step, i) => (
                <li key={step} className="flex items-center gap-4 rounded-2xl border border-green-dark/10 bg-[#f7f4ee] p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#062b22] font-display text-gold">
                    {i + 1}
                  </span>
                  <span className="font-body text-sm font-medium text-green-dark">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#f7f4ee] py-24" aria-labelledby="faq-heading">
          <div className="mx-auto max-w-3xl px-6">
            <h2
              id="faq-heading"
              className="mb-10 font-display text-green-dark"
              style={{ fontSize: "clamp(1.9rem, 3.4vw, 3rem)" }}
            >
              Frequently asked questions
            </h2>
            <div className="space-y-4">
              {FAQS.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-green-dark/10 bg-white p-6">
                  <summary className="cursor-pointer list-none font-body font-semibold text-green-dark">
                    {f.q}
                  </summary>
                  <p className="mt-3 font-body text-sm leading-relaxed text-slate">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#041f19] py-20">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2
              className="mb-5 font-display text-white"
              style={{ fontSize: "clamp(1.9rem, 3.4vw, 3rem)" }}
            >
              Need a count, an audit or a certificate?
            </h2>
            <p className="mb-9 font-body text-white/70">
              Tell us what you need and a specialist will respond within one business day.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/request?service=physical-stock-counting"
                className="rounded-xl bg-[#C9A84C] px-8 py-4 font-body text-sm font-semibold uppercase tracking-[0.18em] text-[#041f19]"
              >
                Request a stock count
              </Link>
              <Link
                href="/contact"
                className="rounded-xl border border-white/20 px-8 py-4 font-body text-sm uppercase tracking-[0.18em] text-white/85 hover:border-gold hover:text-gold"
              >
                Contact us
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
