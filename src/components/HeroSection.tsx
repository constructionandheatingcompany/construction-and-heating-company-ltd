"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Check, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

interface HeroSectionProps {
  onQuickPostcode?: (postcode: string) => void;
}

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

const trustHighlights = [
  "Gas Safe & NICEIC Certified",
  "Fixed Upfront Quotes",
  "12-Month Guarantee",
];

const supportedBrands = [
  "Worcester Bosch",
  "Vaillant",
  "Ideal Heating",
  "Baxi",
  "Viessmann",
  "Megaflo",
];

export function HeroSection({ onQuickPostcode }: HeroSectionProps) {
  const [postcodeInput, setPostcodeInput] = useState("");

  const handleQuoteJump = (e: React.FormEvent) => {
    e.preventDefault();
    if (onQuickPostcode && postcodeInput.trim()) {
      onQuickPostcode(postcodeInput.trim().toUpperCase());
    }
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="top" className="bg-white pb-12 pt-8 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Industry-Standard UK Conversion Flow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_SMOOTH }}
            className="lg:col-span-6"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E05A2B] sm:text-xs">
              GAS SAFE &amp; NICEIC CERTIFIED &bull; LONDON &amp; SURREY
            </p>

            <h1 className="mt-3 font-heading text-[2rem] leading-[1.15] font-extrabold tracking-tight text-[#0B192C] sm:mt-4 sm:text-5xl sm:leading-[1.12] lg:text-[3.15rem] lg:leading-[1.14]">
              Certified Boiler, Heating, Gas &amp; Electrical Care.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Fast fault-finding, annual servicing, landlord safety certificates (CP12
              &amp; EICR), and planned property maintenance across Greater London &amp; the
              South East.
            </p>

            {/* BOXT-Style Unified Postcode + CTA Bar */}
            <form
              onSubmit={handleQuoteJump}
              className="mt-8 flex max-w-lg flex-col gap-2 rounded-2xl border border-slate-200 bg-[#F4F6F9] p-1.5 transition-colors focus-within:border-[#0B192C] focus-within:bg-white sm:flex-row sm:items-center sm:rounded-full"
            >
              <div className="relative flex-1 min-w-0">
                <MapPin className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  aria-label="Enter your UK postcode"
                  placeholder="Enter postcode, e.g. SW4 8DT"
                  value={postcodeInput}
                  onChange={(e) => setPostcodeInput(e.target.value.toUpperCase())}
                  className="h-11 w-full bg-transparent pl-11 pr-4 text-sm font-semibold text-[#0B192C] placeholder:font-normal placeholder:text-slate-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#E05A2B] px-6 text-sm font-bold text-white transition-all hover:bg-[#C94A1E] active:scale-[0.98] sm:rounded-full"
              >
                Book an Engineer
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </form>

            {/* Clean Direct Emergency Line */}
            <div className="mt-4 flex flex-wrap items-center gap-2 pl-1 text-sm text-[#475569]">
              <span>Need an urgent call-out?</span>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-1.5 font-bold text-[#0B192C] transition-colors hover:text-[#E05A2B] tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#E05A2B]" />
                Call {siteConfig.phoneDisplay} (24/7)
              </a>
            </div>

            {/* Clean Single-Row 3-Item Trust Strip */}
            <div className="mt-8 flex flex-wrap lg:flex-nowrap items-center gap-x-5 gap-y-2.5 border-t border-slate-200 pt-6">
              {trustHighlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[#0B192C] xl:text-[13px]"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#E05A2B]" strokeWidth={2.4} />
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Clean, Watermark-Free UK Residential Boiler & Copper Pipework Photo */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_SMOOTH }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[#F4F6F9] shadow-xl">
              <Image
                src="/images/hero-heating.jpg"
                alt="Modern wall-mounted combi boiler with copper pipework and smart thermostat in a UK home"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />

              {/* Single Crisp White Floating Dispatch Card */}
              <div className="absolute bottom-3 left-3 right-3 rounded-2xl border border-slate-100 bg-white/95 px-4 py-3.5 shadow-lg backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-auto sm:px-5 sm:py-4">
                <p className="font-heading text-xs font-bold text-[#0B192C] sm:text-sm">
                  24/7 Emergency &amp; Planned Dispatch
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#475569] sm:text-xs">
                  Greater London &bull; Surrey &bull; Kent
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* UK Boiler & Heating Manufacturer Compatibility Bar */}
        <div className="mt-10 border-t border-slate-100 pt-7 sm:mt-14 sm:pt-8">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 sm:text-xs sm:whitespace-nowrap">
              Servicing &amp; Repairing Leading UK Systems
            </span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 sm:gap-x-8">
              {supportedBrands.map((brand) => (
                <span
                  key={brand}
                  className="font-heading text-xs font-bold tracking-tight text-slate-400 sm:text-sm"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
