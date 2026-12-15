"use client";

import { useCallback, useState } from "react";
import { ApproachSection } from "@/components/approach-section";
import { ConfidentialitySection } from "@/components/confidentiality-section";
import { ContactSection } from "@/components/contact-section";
import { DirectionsSection } from "@/components/directions-section";
import { FormatsSection } from "@/components/formats-section";
import { HeroSection } from "@/components/hero-section";
import { ResultsSection } from "@/components/results-section";
import { SiteHeader } from "@/components/site-header";
import {
  NAV_LINKS,
  SITE_META,
  type DirectionId,
  type FormatId,
} from "@/lib/content";
import type {
  InquiryDirectionValue,
  InquiryFormatValue,
} from "@/lib/inquiry";

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function LandingPage() {
  const [activeDirection, setActiveDirection] =
    useState<Exclude<DirectionId, "partnership">>("business");
  const [inquiryDirection, setInquiryDirection] =
    useState<InquiryDirectionValue>("business");
  const [inquiryFormat, setInquiryFormat] =
    useState<InquiryFormatValue>("diagnostic");

  const handleBookDiagnostic = useCallback(() => {
    setInquiryFormat("diagnostic");
    scrollToSection("contact");
  }, []);

  const handleJumpToDirection = useCallback(
    (direction: Exclude<DirectionId, "partnership">) => {
      setActiveDirection(direction);
      scrollToSection("directions");
    },
    []
  );

  const handleSelectDirectionForInquiry = useCallback(
    (direction: Exclude<DirectionId, "partnership">) => {
      setInquiryDirection(direction);
      scrollToSection("contact");
    },
    []
  );

  const handleSelectFormatForInquiry = useCallback((format: FormatId) => {
    setInquiryFormat(format);
    if (format === "partnership") {
      setInquiryDirection("partnership");
    }
    scrollToSection("contact");
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader onBookDiagnostic={handleBookDiagnostic} />

      <main className="flex-1">
        <HeroSection
          onBookDiagnostic={handleBookDiagnostic}
          onJumpToDirection={handleJumpToDirection}
        />

        <ApproachSection />

        <DirectionsSection
          activeDirection={activeDirection}
          onActiveDirectionChange={setActiveDirection}
          onSelectDirectionForInquiry={handleSelectDirectionForInquiry}
        />

        <FormatsSection onSelectFormatForInquiry={handleSelectFormatForInquiry} />

        <ResultsSection />

        <ConfidentialitySection />

        <ContactSection
          direction={inquiryDirection}
          format={inquiryFormat}
          onDirectionChange={setInquiryDirection}
          onFormatChange={setInquiryFormat}
        />
      </main>

      <footer className="border-t border-border/80 bg-[#090A0C] py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-lg tracking-[0.14em] uppercase text-foreground">
              {SITE_META.brandName}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Архитектор систем и пространств • Стратег • Проводник смыслов
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
