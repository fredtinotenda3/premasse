// app/(public)/contact/page.tsx
// Server component wrapper so the page can export metadata (the form itself
// is a client component and cannot).

import type { Metadata } from "next";
import ContactPageClient from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Premasse Business Services in Harare, Zimbabwe for tax, ZIMRA registration, company registration, NSSA/PRAZ/ZIMDEF compliance and accounting support.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
