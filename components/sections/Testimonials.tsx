import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/trust";

// Renders only when real testimonials have been added in lib/trust.ts.
export default function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section className="bg-white py-24" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-14 max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <div className="h-px w-10 bg-gold" />
            <span className="font-body text-xs font-medium uppercase tracking-[0.25em] text-gold">
              Client feedback
            </span>
          </div>
          <h2
            id="testimonials-heading"
            className="font-display leading-[1.08] text-green-dark"
            style={{ fontSize: "clamp(2rem, 3.6vw, 3.2rem)" }}
          >
            What our clients <em className="text-gold">say.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={`${t.name}-${t.quote.slice(0, 20)}`}
              className="flex flex-col rounded-3xl border border-green-dark/10 bg-[#f7f4ee] p-8"
            >
              <Quote className="mb-5 h-6 w-6 text-gold" aria-hidden="true" />
              <blockquote className="mb-6 font-body leading-relaxed text-green-dark/90">
                {t.quote}
              </blockquote>
              <figcaption className="mt-auto border-t border-green-dark/10 pt-4">
                <p className="font-body text-sm font-semibold text-green-dark">
                  {t.name}
                </p>
                {(t.role || t.company) && (
                  <p className="font-body text-xs text-slate">
                    {[t.role, t.company].filter(Boolean).join(", ")}
                  </p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
