"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";

const valueHighlights = [
  {
    title: "Multi-Trade Engineers",
    description:
      "Gas Safe heating engineers and NICEIC electricians working together under one roof.",
  },
  {
    title: "Upfront Fixed Rates",
    description:
      "Clear, itemised quotations agreed before work starts—with zero hidden surcharges.",
  },
  {
    title: "Rapid UK Response",
    description:
      "24/7 emergency dispatch for no heating, hot water faults, gas leaks, or power loss.",
  },
  {
    title: "Full Certification",
    description:
      "Instant digital CP12 gas certificates, EICR reports, and a 12-month workmanship guarantee.",
  },
];

const timelineSteps = [
  {
    num: "01",
    label: "Request",
    detail: "Book online or call our 24/7 UK desk in 60 seconds.",
  },
  {
    num: "02",
    label: "Dispatch",
    detail: "We assign the nearest certified engineer with live arrival updates.",
  },
  {
    num: "03",
    label: "Resolve",
    detail: "Thorough fault-finding, fixed quote approval, and compliant repair.",
  },
  {
    num: "04",
    label: "Certify",
    detail: "Receive your digital CP12, EICR, or service record immediately.",
  },
];

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export function WhyProcessSection() {
  return (
    <section id="why-us" className="bg-[#0B192C] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Why Choose Us */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#E05A2B]">
              Why Choose Us
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              British Engineering Standards, Built Around Your Property
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {siteConfig.companyName} delivers clean, compliant heating, gas, and
              electrical care for homeowners, landlords, and commercial sites.
            </p>
          </div>
          <div className="shrink-0">
            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#E05A2B] px-6 py-3 text-sm font-bold text-white transition-all hover:bg-[#C94A1E] active:scale-[0.98]"
            >
              Book an Engineer
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* 4 Concise Value Highlights (No bulky boxes) */}
        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {valueHighlights.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_SMOOTH }}
            >
              <div className="h-1 w-8 rounded-full bg-[#E05A2B]" />
              <h3 className="mt-5 font-heading text-lg font-bold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Horizontal 4-Step Timeline */}
        <div className="mt-20 border-t border-white/10 pt-14">
          <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h3 className="font-heading text-xl font-bold tracking-tight text-white">
              How It Works — 4 Simple Steps
            </h3>
            <span className="text-xs font-medium text-slate-400 tabular-nums">
              {siteConfig.accreditations.gasSafe.label} •{" "}
              {siteConfig.accreditations.niceic.label}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {timelineSteps.map((step) => (
              <div key={step.num} className="relative">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 font-heading text-xs font-extrabold text-[#E05A2B] tabular-nums">
                    {step.num}
                  </span>
                  <span className="font-heading text-base font-bold text-white">
                    {step.label}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
