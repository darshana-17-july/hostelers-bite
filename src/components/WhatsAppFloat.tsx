"use client";

import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919146662772?text=Namaste%20Hosteler's%20Bite!%20I%20have%20a%20question%20about%20your%20BAMS%20doctor-formulated%20snacks."
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp Support"
      className="fixed bottom-20 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-xs font-bold text-[#0e2918] shadow-lg transition-transform hover:scale-105 md:bottom-5 md:right-5"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Support</span>
    </a>
  );
}
