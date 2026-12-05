"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials } from "@/config/site";

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export function TestimonialsSection() {
  return (
    <section id="reviews" className="bg-[#F4F6F9] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#E05A2B]">
              Customer Reviews
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#0B192C] sm:text-4xl">
              Trusted Across Surrey, London &amp; Kent
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#0B192C] shadow-[0_4px_20px_rgba(0,0,0,0.03)] tabular-nums">
            <div className="flex items-center gap-0.5 text-[#E05A2B]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#E05A2B]" />
              ))}
            </div>
            <span>4.9 / 5 Average Rating</span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((review, idx) => (
            <motion.blockquote
              key={review.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_SMOOTH }}
              className="flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-[#E05A2B]">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-[#E05A2B]" />
                    ))}
                  </div>
                  <span className="rounded-full bg-[#F4F6F9] px-3 py-1 text-xs font-semibold text-[#475569]">
                    {review.serviceTag}
                  </span>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-[#475569]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-8">
                <p className="font-heading text-sm font-bold text-[#0B192C]">
                  {review.name}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#475569] tabular-nums">
                  {review.location}
                </p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
