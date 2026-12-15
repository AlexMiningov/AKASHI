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
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/70 bg-[#0B0C0E]"
    >
      <div className="draft-grid pointer-events-none absolute inset-0 opacity-80" />

      <div className="relative mx-auto grid min-h-[92vh] max-w-6xl items-center px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-0">
        <div className="relative z-10 order-2 pt-10 lg:order-1 lg:col-span-7 lg:py-28 lg:pr-10">
          <RiseText
            as="h1"
            lines={["Андрей", "Акаши"]}
            immediate
            className="font-serif text-[4.4rem] leading-[0.88] font-normal tracking-[-0.03em] text-foreground sm:text-[6.4rem] lg:text-[7.4rem]"
          />

          <Reveal delayMs={220}>
            <p className="mt-7 max-w-xl font-sans text-[11px] leading-[1.9] font-medium tracking-[0.18em] text-[#c6a67b] uppercase sm:text-xs sm:tracking-[0.2em]">
              Архитектор систем и пространств
              <br />
              Стратег
              <span className="mx-2 text-[#c6a67b]/45">•</span>
              Проводник смыслов
            </p>
          </Reveal>

          <Reveal delayMs={320}>
            <div className="draft-rule mt-8 max-w-xs" />
            <p className="mt-8 max-w-lg font-serif text-[1.65rem] leading-[1.25] font-normal text-foreground/92 sm:text-[1.9rem]">
              «{SITE_META.tagline}»
            </p>
            <p className="mt-5 max-w-md text-sm leading-[1.75] font-light text-muted-foreground">
              {SITE_META.heroSubtitle}
            </p>
          </Reveal>

          <button
            type="button"
            onClick={onBookDiagnostic}
            className="mt-10 inline-flex h-11 items-center border border-[#c6a67b]/55 bg-transparent px-6 font-sans text-[11px] tracking-[0.18em] text-[#edeae2] uppercase transition-colors duration-700 hover:border-[#c6a67b] hover:text-[#c6a67b]"
          >
            Назначить диагностику
          </button>
        </div>

        <div className="relative order-1 h-[78vw] max-h-[640px] min-h-[420px] lg:absolute lg:inset-y-0 lg:right-0 lg:order-2 lg:h-full lg:w-[46%]">
          <Image
            src="/images/portrait.webp"
            alt="Андрей Акаши"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 46vw"
            className="portrait-fade hero-media object-cover object-[center_22%]"
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_36%,rgba(11,12,14,0.55)_78%,#0B0C0E_100%)]" />
        </div>
      </div>

      <div className="relative border-t border-[#c6a67b]/15">
        <div className="mx-auto grid max-w-6xl sm:grid-cols-3">
          {DIRECTIONS.map((dir) => (
            <button
              key={dir.id}
              type="button"
              onClick={() => onJumpToDirection(dir.id)}
              className="group border-b border-[#c6a67b]/15 px-5 py-6 text-left transition-colors duration-700 last:border-b-0 hover:bg-white/[0.02] sm:border-r sm:border-b-0 sm:px-8 sm:last:border-r-0"
            >
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#c6a67b]/80">
                {dir.index}
              </span>
              <p className="mt-3 font-serif text-2xl font-normal text-foreground">
                {dir.shortTitle}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {dir.subtitle}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
