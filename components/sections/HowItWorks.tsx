import Link from "next/link";
import { FileUp, MessageSquareText, PackageCheck } from "lucide-react";
import { whatsappLink, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/contact";

const STEPS = [
  {
    icon: MessageSquareText,
    step: "01",
    title: "Tell us what you need",
    text: "Submit the short online request form, or message us on WhatsApp. It takes a few minutes.",
  },
  {
    icon: FileUp,
    step: "02",
    title: "Upload your documents",
    text: "Share the documents we ask for through a secure upload. No printing, no queues.",
  },
  {
    icon: PackageCheck,
    step: "03",
    title: "We handle it",
    text: "A ZIMRA-registered specialist contacts you within one business day, does the work, and keeps you updated until it's done.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative bg-[#f7f4ee] py-24" aria-labelledby="how-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <div className="h-px w-10 bg-gold" />
              <span className="font-body text-xs font-medium uppercase tracking-[0.25em] text-gold">
                How it works
              </span>
            </div>
            <h2
              id="how-heading"
              className="font-display leading-[1.08] text-green-dark"
              style={{ fontSize: "clamp(2rem, 3.6vw, 3.2rem)" }}
            >
              Three steps. <em className="text-gold">One business day to hear back.</em>
            </h2>
          </div>
        </div>

        <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, step, title, text }) => (
            <li
              key={step}
              className="relative rounded-3xl border border-green-dark/10 bg-white p-8"
            >
              <span
                className="absolute right-7 top-6 font-display text-5xl text-gold/25"
                aria-hidden="true"
              >
                {step}
              </span>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#062b22] text-gold">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mb-3 font-display text-xl text-green-dark">{title}</h3>
              <p className="font-body text-sm leading-relaxed text-slate">{text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/request"
            className="rounded-xl bg-[#062b22] px-8 py-4 text-center font-body text-sm font-semibold uppercase tracking-[0.18em] text-white transition-transform hover:-translate-y-0.5"
          >
            Request a service
          </Link>
          <a
            href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-green-dark/25 px-8 py-4 text-center font-body text-sm font-semibold uppercase tracking-[0.18em] text-green-dark transition-colors hover:border-green-dark"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
