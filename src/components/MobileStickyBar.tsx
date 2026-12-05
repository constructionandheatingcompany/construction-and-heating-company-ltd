"use client";

import React from "react";
import { Phone, CalendarCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

export function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/95 px-3 py-2.5 shadow-[0_-8px_30px_rgba(11,25,44,0.08)] backdrop-blur-md lg:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2.5 sm:gap-3">
        <a
          href={siteConfig.phoneHref}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0B192C] px-3 py-3 text-xs font-bold text-white transition-all hover:bg-[#162844] active:scale-[0.98] sm:px-4 sm:text-sm"
        >
          <Phone className="h-4 w-4 shrink-0 text-[#E05A2B]" />
          <span className="whitespace-nowrap">Call Engineer</span>
        </a>
        <a
          href="#contact"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#E05A2B] px-3 py-3 text-xs font-bold text-white transition-all hover:bg-[#C94A1E] active:scale-[0.98] sm:px-4 sm:text-sm"
        >
          <CalendarCheck className="h-4 w-4 shrink-0" />
          <span className="whitespace-nowrap">Book Quote</span>
        </a>
      </div>
    </div>
  );
}
