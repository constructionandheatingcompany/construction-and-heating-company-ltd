"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Check,
  Flame,
  ShieldCheck,
  Thermometer,
  Zap,
} from "lucide-react";
import { ServiceOptionValue, servicePillars } from "@/config/site";

interface ServicesSectionProps {
  onSelectService: (service: ServiceOptionValue) => void;
}

const iconByServiceId: Record<string, React.ComponentType<{ className?: string }>> = {
  "boiler-services": Flame,
  "central-heating-hot-water": Thermometer,
  "gas-maintenance-compliance": ShieldCheck,
  "electrical-maintenance-testing": Zap,
  "planned-reactive-maintenance": Building2,
};

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleSelect = (value: ServiceOptionValue) => {
    onSelectService(value);
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="bg-[#F4F6F9] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#E05A2B]">
            Our Core Services
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#0B192C] sm:text-4xl">
            Complete Heating, Gas &amp; Electrical Care Under One Roof
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            Select any specialist discipline below to pre-fill your online booking or
            request a fixed-price quotation.
          </p>
        </div>

        {/* Uniform-Width Centered 3 + 2 Card Layout */}
        <div className="mt-14 flex flex-wrap justify-center gap-6">
          {servicePillars.map((pillar, idx) => {
            const Icon = iconByServiceId[pillar.id] ?? Flame;

            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE_SMOOTH }}
                className="group flex w-full flex-col justify-between rounded-2xl bg-white p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(11,25,44,0.08)] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4F6F9] text-[#E05A2B] transition-colors group-hover:bg-[#E05A2B] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-[#F4F6F9] px-3.5 py-1.5 text-xs font-semibold text-[#475569]">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-bold tracking-tight text-[#0B192C]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {pillar.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {pillar.deliverables.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#475569]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E05A2B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2 sm:mt-8">
                  <button
                    type="button"
                    onClick={() => handleSelect(pillar.formValue)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 py-2 text-sm font-bold text-[#E05A2B] underline-offset-4 transition-colors hover:text-[#C94A1E] hover:underline active:scale-[0.98]"
                  >
                    Book this service
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
