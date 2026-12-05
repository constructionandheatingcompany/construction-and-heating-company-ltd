"use client";

import React, { useEffect, useState } from "react";
import { Mail, Phone, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandMark";
import { servicePillars, siteConfig } from "@/config/site";

type LegalDoc = "privacy" | "terms" | null;

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQs", href: "#faqs" },
  { label: "Book Quote", href: "#contact" },
];

export function Footer() {
  const [activeDoc, setActiveDoc] = useState<LegalDoc>(null);

  useEffect(() => {
    if (!activeDoc) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveDoc(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeDoc]);

  return (
    <>
      <footer className="bg-[#0B192C] pb-24 pt-14 text-slate-300 sm:pt-16 lg:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12">
            {/* Company Summary */}
            <div className="lg:col-span-5">
              <BrandLogo dark />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                {siteConfig.companyName} delivers certified boiler, central heating, hot
                water, gas safety, and electrical maintenance across the UK.
              </p>
              <div className="mt-5 space-y-2.5 text-sm">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-2 font-bold text-white transition-colors hover:text-[#E05A2B] tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#E05A2B]" />
                  {siteConfig.phoneDisplay}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 text-slate-300 transition-colors hover:text-white lg:whitespace-nowrap"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#E05A2B]" />
                  <span className="break-all sm:break-normal">{siteConfig.email}</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {servicePillars.map((service) => (
                  <li key={service.id}>
                    <a
                      href="#services"
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Accreditations */}
            <div className="lg:col-span-2">
              <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white">
                Accreditations
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-400">
                <li>
                  <strong className="text-slate-200">
                    {siteConfig.accreditations.gasSafe.label}:
                  </strong>{" "}
                  {siteConfig.accreditations.gasSafe.registrationNumber ||
                    siteConfig.accreditations.gasSafe.summary}
                </li>
                <li>
                  <strong className="text-slate-200">
                    {siteConfig.accreditations.niceic.label}:
                  </strong>{" "}
                  {siteConfig.accreditations.niceic.registrationNumber ||
                    siteConfig.accreditations.niceic.summary}
                </li>
                <li>
                  <strong className="text-slate-200">Company No.:</strong>{" "}
                  <span className="tabular-nums">{siteConfig.companyNumber}</span> (England
                  &amp; Wales)
                </li>
                <li>{siteConfig.registeredOffice}</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-5 text-center text-xs text-slate-400 lg:flex-row lg:items-center lg:text-left">
            <div className="space-y-1">
              <p className="text-slate-300">
                &copy; {new Date().getFullYear()} {siteConfig.companyName} &bull; Registered
                in England &amp; Wales No.{" "}
                <span className="tabular-nums">{siteConfig.companyNumber}</span>
              </p>
              <p className="text-[11px] text-slate-500">
                Registered Office: {siteConfig.registeredOffice}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:justify-end">
              <button
                type="button"
                onClick={() => setActiveDoc("privacy")}
                className="transition-colors hover:text-white"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveDoc("terms")}
                className="transition-colors hover:text-white"
              >
                Terms of Business
              </button>
              <span className="text-[11px] uppercase tracking-wider text-slate-400">
                Created by{" "}
                <a
                  href="https://infinitosoftwares.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#E05A2B] underline underline-offset-4 transition-colors hover:text-[#F07246]"
                >
                  Infinito Softwares Pvt. Ltd.
                </a>
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Self-Contained Legal Modal */}
      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeDoc === "privacy" ? "Privacy Policy" : "Terms of Business"}
          onClick={() => setActiveDoc(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B192C]/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 text-[#475569] shadow-2xl sm:p-8"
          >
            <div className="flex items-center justify-between pb-4">
              <h3 className="font-heading text-xl font-bold text-[#0B192C]">
                {activeDoc === "privacy" ? "Privacy Policy (UK GDPR)" : "Terms of Business"}
              </h3>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                aria-label="Close modal"
                className="rounded-full bg-[#F4F6F9] p-2 text-[#0B192C] hover:bg-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activeDoc === "privacy" ? (
              <div className="mt-2 space-y-3 text-sm leading-relaxed">
                <p>
                  <strong className="text-[#0B192C]">{siteConfig.companyName}</strong>{" "}
                  respects your privacy and processes personal data in accordance with the
                  UK General Data Protection Regulation (UK GDPR) and the Data Protection
                  Act 2018.
                </p>
                <p>
                  <strong className="text-[#0B192C]">Information We Collect:</strong> When
                  you submit a booking or quote enquiry, we collect your name, UK
                  telephone number, email address, postcode, and property fault
                  description solely to respond to your request, dispatch an engineer, and
                  issue statutory compliance certificates (CP12 / EICR).
                </p>
                <p>
                  <strong className="text-[#0B192C]">Data Requests:</strong> We never sell
                  or rent your details to third parties. To request access to or deletion
                  of your data, email{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-semibold text-[#E05A2B] underline"
                  >
                    {siteConfig.email}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <div className="mt-2 space-y-3 text-sm leading-relaxed">
                <p>
                  All boiler, central heating, hot water, gas safety, and electrical
                  maintenance works carried out by{" "}
                  <strong className="text-[#0B192C]">{siteConfig.companyName}</strong> are
                  subject to clear, upfront quotation approval prior to non-emergency
                  repairs.
                </p>
                <p>
                  <strong className="text-[#0B192C]">Emergency Call-Outs:</strong>{" "}
                  Emergency attendance rates are confirmed at the point of booking.
                  Replacement parts and remedial works beyond initial diagnostics are
                  quoted transparently before fitting.
                </p>
                <p>
                  <strong className="text-[#0B192C]">
                    Certification &amp; Guarantees:
                  </strong>{" "}
                  Statutory certificates (CP12 / EICR) are issued digitally upon
                  completion. A 12-month workmanship guarantee applies to repairs and
                  installations carried out by our engineers.
                </p>
              </div>
            )}

            <div className="mt-6 flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="rounded-full bg-[#0B192C] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#162844]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
