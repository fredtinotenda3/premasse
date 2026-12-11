import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  ClipboardCheck,
  Rocket,
  ShieldCheck,
} from "lucide-react";

// Problem-first entry points: visitors arrive with a situation, not a
// service name. Each card routes to the right services.

const SITUATIONS = [
  {
    icon: Rocket,
    title: "I'm starting a business",
    blurb: "Register the company and get set up correctly from day one.",
    links: [
      { label: "Company Registration", href: "/services/company-registration" },
      { label: "ZIMRA / Tax Registration", href: "/services/zimra-tax-registration" },
      { label: "Startup Business Acumen", href: "/services/startup-business-acumen" },
    ],
  },
  {
    icon: ShieldCheck,
    title: "I need to stay compliant",
    blurb: "Clearance certificates and statutory registrations, handled for you.",
    links: [
      { label: "Tax Clearance Certificate", href: "/services/tax-clearance" },
      { label: "NSSA Compliance", href: "/services/nssa-compliance" },
      { label: "PRAZ & ZIMDEF", href: "/services/praz-compliance" },
    ],
  },
  {
    icon: ClipboardCheck,
    title: "I need stock counted or audited",
    blurb: "Independent counts, audits and certification for auditors and operators.",
    links: [
      { label: "Physical Stock Counting", href: "/services/physical-stock-counting" },
      { label: "Warehouse Stock Audits", href: "/services/warehouse-stock-audits" },
      { label: "All stock-taking services", href: "/stock-taking" },
    ],
  },
  {
    icon: Calculator,
    title: "I need accounting support",
    blurb: "Books, management accounts and tax advice for growing businesses.",
    links: [
      { label: "SME Accounting Services", href: "/services/sme-accounting" },
      { label: "Bookkeeping Services", href: "/services/bookkeeping-services" },
      { label: "Tax Accountant Consultation", href: "/services/tax-accountant-consultation" },
    ],
  },
];

export default function SituationPicker() {
  return (
    <section className="relative bg-white py-24" aria-labelledby="situation-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-14 max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <div className="h-px w-10 bg-gold" />
            <span className="font-body text-xs font-medium uppercase tracking-[0.25em] text-gold">
              Where do you want to start?
            </span>
          </div>

          <h2
            id="situation-heading"
            className="font-display leading-[1.08] text-green-dark"
            style={{ fontSize: "clamp(2rem, 3.6vw, 3.2rem)" }}
          >
            Tell us your situation.{" "}
            <em className="text-gold">We&apos;ll point you to the right service.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SITUATIONS.map(({ icon: Icon, title, blurb, links }) => (
            <div
              key={title}
              className="group flex flex-col rounded-3xl border border-green-dark/10 bg-[#f7f4ee] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_20px_50px_rgba(6,43,34,0.10)]"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#062b22] text-gold">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="mb-2 font-display text-xl leading-snug text-green-dark">
                {title}
              </h3>
              <p className="mb-6 font-body text-sm leading-relaxed text-slate">
                {blurb}
              </p>

              <ul className="mt-auto space-y-2.5 border-t border-green-dark/10 pt-5">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="flex items-center justify-between gap-3 font-body text-sm text-green-dark/80 transition-colors hover:text-green-dark"
                    >
                      <span>{l.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-gold transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
