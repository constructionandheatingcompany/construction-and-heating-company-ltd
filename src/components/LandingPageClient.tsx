"use client";

import React, { useState } from "react";
import { ContactSection } from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { ServicesSection } from "@/components/ServicesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { WhyProcessSection } from "@/components/WhyProcessSection";
import { ServiceOptionValue } from "@/config/site";

export function LandingPageClient() {
  const [selectedService, setSelectedService] = useState<ServiceOptionValue>(
    "Boiler Repair / Service"
  );
  const [prefilledPostcode, setPrefilledPostcode] = useState("");

  const handleSelectService = (service: ServiceOptionValue) => {
    setSelectedService(service);
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Header />
      <main className="flex-1">
        <HeroSection onQuickPostcode={setPrefilledPostcode} />
        <ServicesSection onSelectService={handleSelectService} />
        <WhyProcessSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection
          selectedService={selectedService}
          prefilledPostcode={prefilledPostcode}
        />
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}
