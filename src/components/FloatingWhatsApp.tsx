"use client";

import { buildWhatsAppUrl } from "@/lib/constants";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MAHIMA HOLIDAYZ on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-whatsapp px-4 py-3.5 text-white shadow-xl shadow-whatsapp/35 ring-2 ring-white/80 transition-all duration-300 hover:scale-105 hover:bg-whatsapp-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-whatsapp sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden text-sm font-semibold tracking-wide sm:inline">
        WhatsApp Enquiry
      </span>
    </a>
  );
}
