"use client";

// Floating contact buttons (WhatsApp + call) on public pages. Hidden in the
// admin dashboard, client portal and auth screens.

import { usePathname } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import {
  PHONE_TEL,
  PHONE_DISPLAY,
  whatsappLink,
  DEFAULT_WHATSAPP_MESSAGE,
} from "@/lib/contact";

const HIDDEN_PREFIXES = ["/dashboard", "/portal", "/login", "/payment"];

export default function WhatsAppButton() {
  const pathname = usePathname();

  if (HIDDEN_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return null;
  }

  return (
    <div
      className="fixed right-4 z-40 flex flex-col items-end gap-3 sm:right-6"
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom, 0px))" }}
    >
      <a
        href={PHONE_TEL}
        aria-label={`Call Premasse on ${PHONE_DISPLAY}`}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A84C]/40 bg-[#062b22] text-[#C9A84C] shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-transform hover:scale-105 md:hidden"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>

      <a
        href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Premasse on WhatsApp"
        className="group flex h-14 items-center gap-3 rounded-full bg-[#25D366] px-4 text-white shadow-[0_12px_34px_rgba(0,0,0,0.3)] transition-transform hover:scale-105 sm:px-5"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
        <span className="hidden font-body text-sm font-semibold sm:inline">
          WhatsApp us
        </span>
      </a>
    </div>
  );
}
