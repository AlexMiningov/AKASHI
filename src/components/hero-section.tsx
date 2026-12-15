"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DIRECTIONS, SITE_META, type DirectionId } from "@/lib/content";

interface HeroSectionProps {
  portraitSrc?: string;
  onBookDiagnostic: () => void;
  onJumpToDirection: (direction: Exclude<DirectionId, "partnership">) => void;
}

export function HeroSection({
  portraitSrc,
  onBookDiagnostic,
  onJumpToDirection,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/80 bg-[#0B0C0E]"
    >
      <div className="architectural-grid pointer-events-none absolute inset-0 opacity-75" />
      <div className="hero-radial-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="mb-7 inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] tracking-[0.16em] text-brass uppercase">
              <span>{SITE_META.roles[0]}</span>
              <span className="text-brass/40">•</span>
              <span>{SITE_META.roles[1]}</span>
              <span className="text-brass/40">•</span>
              <span>{SITE_META.roles[2]}</span>
            </div>

            <h1 className="font-serif text-[2.45rem] leading-[1.08] font-normal tracking-[-0.01em] text-foreground sm:text-[3.3rem] lg:text-[3.75rem]">
              «{SITE_META.tagline}»
            </h1>

            <p className="mt-7 max-w-xl text-base leading-[1.7] font-light text-muted-foreground sm:text-[17px]">
              {SITE_META.heroSubtitle}
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Button
                type="button"
                size="lg"
                onClick={onBookDiagnostic}
                className="h-12 rounded-sm bg-brass px-6 text-xs font-medium tracking-[0.1em] text-[#0B0C0E] uppercase transition-all hover:bg-brass-soft"
              >
                <span>Назначить диагностику · 1,5 часа</span>
                <ArrowRight className="ml-1 size-4" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                nativeButton={false}
                render={<a href="#directions" />}
                className="h-12 rounded-sm border-border bg-transparent px-6 text-xs font-medium tracking-[0.1em] text-foreground uppercase hover:border-brass/50 hover:bg-white/[0.03]"
              >
                <span>Направления работы</span>
                <ArrowDownRight className="ml-1 size-4 text-brass" />
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border/70 pt-6 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="size-3.5 text-brass" />
                Закрытый контур и конфиденциальность
              </span>
              <span className="hidden text-border sm:inline">|</span>
              <span>Беларусь · Россия · Онлайн по всему миру</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-border/90 bg-[#101216]">
                {portraitSrc ? (
                  <>
                    <Image
                      src={portraitSrc}
                      alt="Андрей Акаши — Архитектор систем и пространств"
                      fill
                      priority
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 420px"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-transparent to-transparent opacity-70" />
                  </>
                ) : (
                  <ArchitecturalMonolith />
                )}

                <div className="pointer-events-none absolute inset-3 border border-brass/20" />

                <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between border-t border-white/10 pt-3.5">
                  <div>
                    <p className="font-serif text-lg tracking-[0.1em] uppercase text-foreground">
                      {SITE_META.brandName}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] tracking-[0.16em] text-brass/90 uppercase">
                      Внешний навигатор
                    </p>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
                    BY / RU
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-px border border-border/80 bg-border/80 sm:grid-cols-3 lg:mt-20">
          {DIRECTIONS.map((dir) => (
            <button
              key={dir.id}
              type="button"
              onClick={() => onJumpToDirection(dir.id)}
              className="group flex flex-col justify-between bg-[#0E1014] px-5 py-5 text-left transition-colors hover:bg-[#14171D]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.16em] text-brass">
                  {dir.index}
                </span>
                <ArrowDownRight className="size-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-brass" />
              </div>
              <div className="mt-4">
                <p className="font-serif text-xl font-medium text-foreground">
                  {dir.shortTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {dir.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArchitecturalMonolith() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#0E1014]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 52% 36%, rgba(198,166,123,0.16) 0%, rgba(198,166,123,0.04) 38%, rgba(11,12,14,0.92) 76%)",
        }}
      />

      <svg
        viewBox="0 0 360 450"
        aria-hidden="true"
        className="relative h-full w-full opacity-90"
      >
        <g stroke="rgba(237,234,226,0.09)" strokeWidth="0.75" fill="none">
          <line x1="180" y1="24" x2="180" y2="390" />
          <line x1="36" y1="196" x2="324" y2="196" />
          <rect x="44" y="44" width="272" height="318" />
        </g>

        <g stroke="rgba(198,166,123,0.34)" strokeWidth="0.9" fill="none">
          <circle cx="180" cy="196" r="118" strokeDasharray="2 5" />
          <circle cx="180" cy="196" r="82" />
          <circle cx="180" cy="196" r="46" stroke="rgba(198,166,123,0.58)" />
        </g>

        <g stroke="rgba(198,166,123,0.55)" strokeWidth="1" fill="none">
          <polygon points="180,96 266,246 94,246" />
          <circle cx="180" cy="196" r="3" fill="#C6A67B" />
        </g>

        <text
          x="180"
          y="74"
          textAnchor="middle"
          fill="rgba(198,166,123,0.75)"
          fontSize="9"
          letterSpacing="3.4"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          СИСТЕМА · ПРОСТРАНСТВО · СМЫСЛ
        </text>
      </svg>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-8">
        <span className="font-serif text-4xl tracking-[0.26em] text-foreground/90">
          {SITE_META.shortMark}
        </span>
        <span className="mt-2 font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
          Точка баланса
        </span>
      </div>
    </div>
  );
}
