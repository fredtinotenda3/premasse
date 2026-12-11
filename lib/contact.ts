// lib/contact.ts
// Single source of truth for public contact details. Override via env in
// Vercel (NEXT_PUBLIC_PHONE / NEXT_PUBLIC_WHATSAPP_NUMBER); the fallbacks keep
// the site working if the variables are ever missing.

export const PHONE_DISPLAY =
  process.env.NEXT_PUBLIC_PHONE?.trim() || "+263 77 343 3473";

// Digits only, with country code, as wa.me expects (e.g. 263773433473).
export const WHATSAPP_DIGITS = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "263773433473"
).replace(/\D/g, "");

export const PHONE_TEL = `tel:${PHONE_DISPLAY.replace(/[^+\d]/g, "")}`;

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_DIGITS}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Premasse, I'd like help with a service.";

// Optional street address. Set NEXT_PUBLIC_ADDRESS in Vercel (e.g.
// "12 Example Street, Avondale, Harare") once you have a real office address.
// Nothing address-related is shown until it is set.
export const ADDRESS = process.env.NEXT_PUBLIC_ADDRESS?.trim() || "";
