"use client";

import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { RiseText } from "@/components/rise-text";
import { DIRECTIONS, SITE_META, type DirectionId } from "@/lib/content";

interface HeroSectionProps {
  onBookDiagnostic: () => void;
  onJumpToDirection: (direction: Exclude<DirectionId, "partnership">) => void;
}

export function HeroSection({
  onBookDiagnostic,
  onJumpToDirection,
}: HeroSectionProps) {
  return (
    <section id="top" className="relative min-h-[calc(100svh-4.5rem)] bg-[#0B0C0E]">
      <Image
        src="/images/portrait.webp"
        alt="Андрей Акаши"
        fill
        priority
        sizes="100vw"
        className="hero-media object-cover object-[center_18%]"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(11,12,14,0.82)_0%,rgba(11,12,14,0.42)_48%,rgba(11,12,14,0.12)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,12,14,0.45)_0%,transparent_28%,rgba(11,12,14,0.55)_100%)]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-6xl flex-col px-5 pt-8 pb-8 sm:px-8">
        <div className="mt-auto">
        <RiseText
          as="h1"
          lines={["Андрей", "Акаши"]}
          immediate
          className="max-w-4xl font-serif text-[4.2rem] leading-[0.84] font-normal tracking-[-0.03em] text-[#edeae2] sm:text-[5.6rem] lg:text-[6.4rem]"
        />

        <Reveal delayMs={220}>
          <p className="mt-5 max-w-xl font-sans text-[11px] leading-[1.9] font-medium tracking-[0.18em] text-[#d7be98] uppercase sm:text-xs sm:tracking-[0.2em]">
            Архитектор систем и пространств
            <br />
            Стратег
            <span className="mx-2 text-[#d7be98]/45">•</span>
            Проводник смыслов
          </p>
        </Reveal>

        <Reveal delayMs={320}>
          <p className="mt-6 max-w-lg font-serif text-[1.45rem] leading-[1.25] font-normal text-[#edeae2] sm:text-[1.7rem]">
            «{SITE_META.tagline}»
          </p>
          <p className="mt-4 max-w-md text-sm leading-[1.75] font-light text-[#edeae2]/75">
            {SITE_META.heroSubtitle}
          </p>
        </Reveal>

        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <button
            type="button"
            onClick={onBookDiagnostic}
            className="inline-flex h-11 w-fit items-center bg-[#edeae2] px-6 font-sans text-[11px] tracking-[0.18em] text-[#141518] uppercase transition-colors duration-700 hover:bg-[#c6a67b]"
          >
            Назначить диагностику
          </button>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {DIRECTIONS.map((dir) => (
              <button
                key={dir.id}
                type="button"
                onClick={() => onJumpToDirection(dir.id)}
                className="text-[11px] tracking-[0.16em] text-[#edeae2]/80 uppercase transition-colors duration-700 hover:text-[#d7be98]"
              >
                {dir.shortTitle}
              </button>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
