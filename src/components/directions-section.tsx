"use client";

import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { RiseText } from "@/components/rise-text";
import { DIRECTIONS, LAND_PHOTOS, type DirectionId } from "@/lib/content";

interface DirectionsSectionProps {
  activeDirection: Exclude<DirectionId, "partnership">;
  onActiveDirectionChange: (value: Exclude<DirectionId, "partnership">) => void;
  onSelectDirectionForInquiry: (
    direction: Exclude<DirectionId, "partnership">
  ) => void;
}

export function DirectionsSection({
  activeDirection,
  onActiveDirectionChange,
  onSelectDirectionForInquiry,
}: DirectionsSectionProps) {
  return (
    <section
      id="directions"
      className="relative overflow-hidden border-b border-border/70 bg-[#0B0C0E] py-24 sm:py-32"
    >
      <div className="draft-grid pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#c6a67b]/80 uppercase">
            02 / Направления работы
          </p>
          <RiseText
            text="Одна оптика — три масштаба"
            className="mt-4 max-w-3xl font-serif text-4xl font-normal leading-[1.05] text-foreground sm:text-6xl"
          />
          <div className="draft-rule mt-6 max-w-[12rem]" />
          <p className="mt-6 max-w-2xl text-sm leading-[1.8] font-light text-muted-foreground sm:text-base">
            Бизнес, пространство на земле и внутреннее состояние лидера подчиняются
            одним законам архитектуры. Перекос в одном уровне неизбежно отражается на
            остальных — поэтому я работаю с тем контуром, где сейчас находится главная
            точка напряжения.
          </p>
        </Reveal>

        <Reveal delayMs={120} className="mt-14">
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#c6a67b]/70 uppercase">
            Пространство и земля
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {LAND_PHOTOS.map((photo) => (
              <figure key={photo.src} className="relative">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#101216]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="photo-settle object-cover"
                  />
                  <div className="photo-veil pointer-events-none absolute inset-0" />
                </div>
              </figure>
            ))}
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground/80">
            Аэрофото:{" "}
            {LAND_PHOTOS.map((photo, index) => (
              <span key={photo.href}>
                {index > 0 ? " · " : null}
                <a
                  href={photo.href}
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-[#c6a67b]/30 underline-offset-2 hover:text-[#c6a67b]"
                >
                  {photo.credit}, {photo.source}
                </a>
              </span>
            ))}
            . Лицензия Pexels, коммерческое использование.
          </p>
        </Reveal>

        <div
          role="tablist"
          aria-label="Направления работы"
          className="mt-16 grid grid-cols-1 border-b border-[#c6a67b]/20 sm:grid-cols-3"
        >
          {DIRECTIONS.map((dir) => {
            const selected = activeDirection === dir.id;
            return (
              <button
                key={dir.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onActiveDirectionChange(dir.id)}
                className={`border-b px-0 py-4 text-left transition-colors duration-700 sm:border-b-2 sm:px-4 sm:first:pl-0 ${
                  selected
                    ? "border-[#c6a67b] text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#c6a67b]/75">
                  {dir.index}
                </span>
                <span className="mt-1 block font-serif text-2xl font-normal">
                  {dir.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {DIRECTIONS.filter((dir) => dir.id === activeDirection).map((dir) => (
          <div key={dir.id} role="tabpanel" className="bg-[#0B0C0E] pt-10">
                <div className="grid gap-12 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h3 className="font-serif text-3xl font-normal leading-snug text-foreground sm:text-4xl">
                      {dir.title}
                    </h3>
                    <p className="mt-5 text-sm leading-[1.8] text-foreground/85">
                      {dir.lead}
                    </p>
                    <p className="mt-6 text-sm leading-[1.75] text-muted-foreground">
                      {dir.audience}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectDirectionForInquiry(dir.id)}
                      className="mt-8 inline-flex h-11 items-center border border-[#c6a67b]/40 px-5 font-sans text-[11px] tracking-[0.16em] text-[#edeae2] uppercase transition-colors duration-700 hover:border-[#c6a67b] hover:text-[#c6a67b]"
                    >
                      {dir.ctaLabel}
                    </button>
                  </div>

                  <div className="border-t border-[#c6a67b]/20 lg:col-span-7 lg:border-t-0 lg:border-l lg:pl-10">
                    {dir.services.map((service, idx) => (
                      <div
                        key={service.title}
                        className="border-b border-[#c6a67b]/15 py-6 last:border-b-0"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-[11px] tracking-[0.14em] text-[#c6a67b]/80">
                            {dir.index}.{idx + 1}
                          </span>
                          <h4 className="font-serif text-2xl font-normal text-foreground">
                            {service.title}
                          </h4>
                        </div>
                        <p className="mt-2 pl-10 text-sm leading-[1.75] text-muted-foreground">
                          {service.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
          </div>
        ))}
      </div>
    </section>
  );
}
