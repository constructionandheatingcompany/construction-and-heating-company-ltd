"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Phone } from "lucide-react";
import { faqItems, siteConfig } from "@/config/site";

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const displayedFaqs = faqItems.slice(0, 6);

  return (
    <section id="faqs" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Heading + Quick Call Card */}
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#E05A2B]">
              Frequently Asked Questions
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#0B192C] sm:text-4xl">
              Clear Answers Before You Book
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Everything UK homeowners, landlords, and commercial property managers ask
              about response times, CP12 &amp; EICR compliance, and fixed pricing.
            </p>

            <div className="mt-8 rounded-2xl bg-[#F4F6F9] p-6">
              <p className="font-heading text-base font-bold text-[#0B192C]">
                Need urgent advice from an engineer?
              </p>
              <p className="mt-1.5 text-sm text-[#475569]">
                Our UK dispatch desk is open 24/7 for emergency call-outs and technical
                queries.
              </p>
              <a
                href={siteConfig.phoneHref}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0B192C] px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-[#162844] active:scale-[0.98] tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#E05A2B]" />
                {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Column: Minimal Border-Bottom Accordion */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {displayedFaqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#E05A2B]"
                    >
                      <span className="font-heading text-base font-bold text-[#0B192C] sm:text-lg">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#475569] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#E05A2B]" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: EASE_SMOOTH }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 text-sm leading-relaxed text-[#475569] sm:text-base">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
