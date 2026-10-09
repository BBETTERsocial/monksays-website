"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { hasPublicPhone, siteConfig } from "@/lib/site-config";

export function WhatsAppButton() {
  const showDirect = hasPublicPhone();

  if (!showDirect) {
    return (
      <div className="mobile-dock md:hidden">
        <Link href="/contact" className="mobile-dock__link bg-forest text-white">
          Get a manufacturing quote
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    );
  }

  return (
    <>
      <a
        href={siteConfig.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="group font-display bg-forest hover:bg-forest-deep fixed right-7 bottom-7 z-40 hidden items-center gap-0 overflow-hidden rounded-[var(--radius)] py-3.5 pr-4 pl-4 text-sm font-semibold text-white shadow-[0_18px_34px_-20px_rgba(7,33,26,0.75)] transition-all duration-300 md:inline-flex"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden />
        <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:ml-2.5 group-hover:max-w-[7rem] group-hover:opacity-100">
          WhatsApp
        </span>
      </a>

      <div className="mobile-dock flex md:hidden">
        <a
          href={siteConfig.phoneHref}
          className="mobile-dock__link text-forest"
        >
          <Phone className="h-4 w-4" aria-hidden />
          Call
        </a>
        <a
          href={siteConfig.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-dock__link bg-forest text-white"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          WhatsApp
        </a>
      </div>
    </>
  );
}
