"use client";

import { useCallback, useState } from "react";
import { ApproachSection } from "@/components/approach-section";
import { ConfidentialitySection } from "@/components/confidentiality-section";
import { ContactSection } from "@/components/contact-section";
import { DirectionsSection } from "@/components/directions-section";
import { FormatsSection } from "@/components/formats-section";
import { HeroSection } from "@/components/hero-section";
import { ResultsSection } from "@/components/results-section";
import { scrollToId, SmoothScroll } from "@/components/smooth-scroll";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { type DirectionId, type FormatId } from "@/lib/content";
import type {
  InquiryDirectionValue,
  InquiryFormatValue,
} from "@/lib/inquiry";

function scrollToSection(id: string) {
  scrollToId(id);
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
    <div className="flex min-h-screen flex-col bg-stone-surface text-stone-ink">
      <SmoothScroll />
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

      <SiteFooter />
    </div>
  );
}
