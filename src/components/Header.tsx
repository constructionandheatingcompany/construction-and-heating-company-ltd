"use client";

import React, { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandMark";
import { siteConfig } from "@/config/site";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQs", href: "#faqs" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg shadow-[0_1px_0_rgba(11,25,44,0.06)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:gap-6 sm:px-6 sm:py-4 lg:px-8">
        {/* Left: Brand Mark + Wordmark */}
        <a
          href="#top"
          className="min-w-0 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A2B] lg:shrink-0"
        >
          <BrandLogo />
        </a>

        {/* Centre: 4 Clean Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {navItems.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-semibold text-[#475569] transition-colors hover:text-[#0B192C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Clean Phone Link + Pill Copper CTA */}
        <div className="hidden lg:flex items-center gap-6">
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-bold text-[#0B192C] tabular-nums transition-colors hover:text-[#E05A2B]"
          >
            <Phone className="h-4 w-4 shrink-0 text-[#E05A2B]" />
            {siteConfig.phoneDisplay}
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#E05A2B] px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-[#C94A1E] active:scale-[0.98]"
          >
            Book an Engineer
          </a>
        </div>

        {/* Mobile / Tablet Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F4F6F9] text-[#0B192C] transition-colors hover:bg-slate-200 lg:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="bg-white px-4 pb-5 pt-2 shadow-[0_12px_30px_rgba(11,25,44,0.08)] lg:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-[#0B192C] hover:bg-[#F4F6F9]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 grid grid-cols-1 gap-2.5 pt-2">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#F4F6F9] px-4 py-3 text-sm font-bold text-[#0B192C] tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#E05A2B]" />
              {siteConfig.phoneDisplay}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#E05A2B] px-4 py-3 text-sm font-bold text-white"
            >
              Book an Engineer
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
