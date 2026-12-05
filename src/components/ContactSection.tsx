"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { ServiceOptionValue, siteConfig } from "@/config/site";

interface ContactSectionProps {
  selectedService: ServiceOptionValue;
  prefilledPostcode?: string;
}

const serviceOptions: ServiceOptionValue[] = [
  "Boiler Repair / Service",
  "Heating & Hot Water",
  "Gas Maintenance / CP12",
  "Electrical Maintenance / EICR",
  "Emergency Call-Out",
  "General Maintenance",
];

const urgencyPills = [
  "Emergency Today",
  "Within 48 Hours",
  "Planned Maintenance",
] as const;

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export function ContactSection({
  selectedService,
  prefilledPostcode = "",
}: ContactSectionProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [postcode, setPostcode] = useState(prefilledPostcode);
  const [service, setService] = useState<ServiceOptionValue>(selectedService);
  const [urgency, setUrgency] = useState<string>("Within 48 Hours");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    setService(selectedService);
  }, [selectedService]);

  useEffect(() => {
    if (prefilledPostcode) {
      setPostcode(prefilledPostcode);
    }
  }, [prefilledPostcode]);

  useEffect(() => {
    if (!dropdownOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [dropdownOpen]);

  const handleSelectKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!dropdownOpen) {
        setDropdownOpen(true);
        return;
      }
      const currentIdx = serviceOptions.indexOf(service);
      const nextIdx =
        e.key === "ArrowDown"
          ? (currentIdx + 1) % serviceOptions.length
          : (currentIdx - 1 + serviceOptions.length) % serviceOptions.length;
      setService(serviceOptions[nextIdx]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          postcode,
          service,
          urgency,
          message,
          website,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            `We could not send your request. Please call us directly on ${siteConfig.phoneDisplay}.`
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you. Your enquiry has been received by our UK dispatch desk and an engineer will contact you shortly."
      );
      setFullName("");
      setPhone("");
      setEmail("");
      setPostcode("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        `Network error while submitting your request. Please call ${siteConfig.phoneDisplay} for immediate assistance.`
      );
    }
  };

  return (
    <section id="contact" className="bg-[#F4F6F9] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#E05A2B]">
            Book an Engineer or Request a Quote
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#0B192C] sm:text-4xl">
            Get a Fast, Fixed-Price Quote
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#475569]">
            Tell us what you need below, or call{" "}
            <a
              href={siteConfig.phoneHref}
              className="font-bold text-[#0B192C] underline decoration-[#E05A2B] underline-offset-4 transition-colors hover:text-[#E05A2B] tabular-nums"
            >
              {siteConfig.phoneDisplay}
            </a>{" "}
            for 24/7 emergency dispatch.
          </p>
        </div>

        {/* Dedicated Spacious Booking Card */}
        <div className="mt-10 rounded-3xl bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:p-10 lg:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Honeypot */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            {/* Urgency Pills */}
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-[#0B192C]">
                How Urgent Is This? *
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {urgencyPills.map((pill) => {
                  const active = urgency === pill;
                  return (
                    <button
                      key={pill}
                      type="button"
                      onClick={() => setUrgency(pill)}
                      className={`min-h-[44px] cursor-pointer rounded-full px-5 py-2 text-sm font-bold transition-all active:scale-[0.98] ${
                        active
                          ? "bg-[#0B192C] text-white"
                          : "bg-[#F4F6F9] text-[#475569] hover:bg-slate-200 hover:text-[#0B192C]"
                      }`}
                    >
                      {pill}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0B192C]"
                >
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  placeholder="e.g. James Thornton"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-2 h-12 w-full rounded-xl bg-[#F4F6F9] px-4 text-sm text-[#0B192C] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E05A2B]/40"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0B192C]"
                >
                  Phone Number (UK) *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="e.g. 07700 900077"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-2 h-12 w-full rounded-xl bg-[#F4F6F9] px-4 text-sm text-[#0B192C] placeholder:text-slate-400 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E05A2B]/40"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0B192C]"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="e.g. james@example.co.uk"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 h-12 w-full rounded-xl bg-[#F4F6F9] px-4 text-sm text-[#0B192C] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E05A2B]/40"
                />
              </div>

              <div>
                <label
                  htmlFor="postcode"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0B192C]"
                >
                  Postcode *
                </label>
                <input
                  id="postcode"
                  name="postcode"
                  type="text"
                  required
                  placeholder="e.g. SW4 8DT"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value.toUpperCase())}
                  className="mt-2 h-12 w-full rounded-xl bg-[#F4F6F9] px-4 text-sm font-medium text-[#0B192C] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E05A2B]/40"
                />
              </div>
            </div>

            {/* Custom Branded Service Dropdown */}
            <div ref={dropdownRef} className="relative">
              <label
                htmlFor="service-trigger"
                className="block text-xs font-bold uppercase tracking-wider text-[#0B192C]"
              >
                Service Required *
              </label>
              <input type="hidden" name="service" value={service} />

              <button
                id="service-trigger"
                type="button"
                aria-haspopup="listbox"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((prev) => !prev)}
                onKeyDown={handleSelectKeyDown}
                className={`mt-2 flex h-12 w-full cursor-pointer items-center justify-between rounded-xl px-4 text-left text-sm font-semibold text-[#0B192C] transition-all ${
                  dropdownOpen
                    ? "bg-white ring-2 ring-[#E05A2B]/40"
                    : "bg-[#F4F6F9] hover:bg-slate-200/70"
                }`}
              >
                <span>{service}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#475569] transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180 text-[#E05A2B]" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.ul
                    role="listbox"
                    aria-label="Service Required"
                    initial={{ opacity: 0, y: -6, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.99 }}
                    transition={{ duration: 0.16, ease: EASE_SMOOTH }}
                    className="absolute left-0 right-0 z-30 mt-2 space-y-1 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2 shadow-[0_18px_45px_rgba(11,25,44,0.12)]"
                  >
                    {serviceOptions.map((option) => {
                      const isSelected = service === option;
                      return (
                        <li key={option} role="option" aria-selected={isSelected}>
                          <button
                            type="button"
                            onClick={() => {
                              setService(option);
                              setDropdownOpen(false);
                            }}
                            className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                              isSelected
                                ? "bg-[#F4F6F9] font-bold text-[#0B192C]"
                                : "font-medium text-[#475569] hover:bg-[#F4F6F9] hover:text-[#0B192C]"
                            }`}
                          >
                            <span>{option}</span>
                            {isSelected && (
                              <Check className="h-4 w-4 shrink-0 text-[#E05A2B]" strokeWidth={2.5} />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs font-bold uppercase tracking-wider text-[#0B192C]"
              >
                Fault Details or Requirements *
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Tell us about your boiler, heating system, electrical fault, or certificates required..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-2 w-full rounded-xl bg-[#F4F6F9] p-4 text-sm text-[#0B192C] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E05A2B]/40"
              />
            </div>

            {status === "success" && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-900"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <p>{feedback}</p>
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-sm text-red-900"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                <p>{feedback}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#E05A2B] px-8 py-4 text-base font-bold text-white shadow-[0_8px_24px_rgba(224,90,43,0.25)] transition-all hover:bg-[#C94A1E] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Sending Request...
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  Request Quote &amp; Booking
                </>
              )}
            </button>
          </form>

          {/* Direct Contact Strip inside Card Footer */}
          <div className="mt-8 flex flex-col items-center justify-center gap-4 border-t border-slate-100 pt-6 text-xs font-medium text-[#475569] sm:flex-row sm:gap-8">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 font-bold text-[#0B192C] transition-colors hover:text-[#E05A2B] tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#E05A2B]" />
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 font-semibold text-[#0B192C] transition-colors hover:text-[#E05A2B]"
            >
              <Mail className="h-4 w-4 text-[#E05A2B]" />
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
