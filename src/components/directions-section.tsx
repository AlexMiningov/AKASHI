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
      className="border-b border-[#141518]/10 bg-stone-surface py-20 text-stone-ink sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.22em] text-brass-deep uppercase">
                02 / Направления работы
              </p>
              <RiseText
                text="Одна оптика — три масштаба"
                className="mt-4 font-serif text-4xl font-normal leading-[1.02] text-stone-ink sm:text-6xl"
              />
            </div>
            <p className="text-sm leading-[1.8] text-stone-muted lg:col-span-5">
              Бизнес, пространство на земле и внутреннее состояние лидера подчиняются
              одним законам архитектуры. Перекос в одном уровне неизбежно отражается на
              остальных — поэтому я работаю с тем контуром, где сейчас находится главная
              точка напряжения.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {DIRECTIONS.map((dir) => {
            const selected = activeDirection === dir.id;
            const photo = dir.id === "space" ? LAND_PHOTOS[0] : null;
            const dark = dir.id === "business" || Boolean(photo);
            return (
              <button
                key={dir.id}
                type="button"
                onClick={() => onActiveDirectionChange(dir.id)}
                className={`relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl p-6 text-left transition-transform duration-700 sm:min-h-[420px] ${
                  dir.id === "personal" ? "bg-[#e7e2d8]" : "bg-[#141518]"
                } ${selected ? "ring-2 ring-[#8c6e46]" : ""}`}
              >
                {photo ? (
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="photo-settle object-cover"
                  />
                ) : null}
                {photo ? (
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/80 via-[#0B0C0E]/15 to-transparent" />
                ) : null}
                <span
                  className={`relative font-mono text-[10px] tracking-[0.2em] ${
                    dark ? "text-[#d7be98]" : "text-brass-deep"
                  }`}
                >
                  {dir.index}
                </span>
                <span
                  className={`relative mt-2 font-serif text-3xl font-normal ${
                    dark ? "text-[#edeae2]" : "text-stone-ink"
                  }`}
                >
                  {dir.shortTitle}
                </span>
                <span
                  className={`relative mt-2 text-xs leading-relaxed ${
                    dark ? "text-[#edeae2]/75" : "text-stone-muted"
                  }`}
                >
                  {dir.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tablist"
          aria-label="Направления работы"
          className="mt-14 grid grid-cols-1 border-b border-[#141518]/15 sm:grid-cols-3"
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
                    ? "border-brass-deep text-stone-ink"
                    : "border-transparent text-stone-muted hover:text-stone-ink"
                }`}
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-brass-deep">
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
          <div key={dir.id} role="tabpanel" className="pt-10">
                <div className="grid gap-12 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h3 className="font-serif text-3xl font-normal leading-snug text-stone-ink sm:text-4xl">
                      {dir.title}
                    </h3>
                    <p className="mt-5 text-sm leading-[1.8] text-stone-ink/90">
                      {dir.lead}
                    </p>
                    <p className="mt-6 text-sm leading-[1.75] text-stone-muted">
                      {dir.audience}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectDirectionForInquiry(dir.id)}
                      className="mt-8 inline-flex h-11 items-center bg-[#141518] px-5 font-sans text-[11px] tracking-[0.16em] text-[#edeae2] uppercase transition-colors duration-700 hover:bg-[#8c6e46]"
                    >
                      {dir.ctaLabel}
                    </button>
                  </div>

                  <div className="border-t border-[#141518]/12 lg:col-span-7 lg:border-t-0 lg:border-l lg:pl-10">
                    {dir.services.map((service, idx) => (
                      <div
                        key={service.title}
                        className="border-b border-[#141518]/10 py-6 last:border-b-0"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-[11px] tracking-[0.14em] text-brass-deep">
                            {dir.index}.{idx + 1}
                          </span>
                          <h4 className="font-serif text-2xl font-normal text-stone-ink">
                            {service.title}
                          </h4>
                        </div>
                        <p className="mt-2 pl-10 text-sm leading-[1.75] text-stone-muted">
                          {service.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
          </div>
        ))}
      </div>

      <figure className="relative mt-16 h-[70vw] min-h-[340px] max-h-[620px] overflow-hidden">
        <Image
          src={LAND_PHOTOS[2].src}
          alt={LAND_PHOTOS[2].alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_20%,rgba(11,12,14,0.62)_100%)]" />
        <figcaption className="absolute inset-x-0 bottom-0">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 pb-8 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:pb-10">
            <p className="max-w-xl font-serif text-3xl leading-[1.05] text-[#edeae2] sm:text-5xl">
              {DIRECTIONS[1].subtitle}
            </p>
            <p className="max-w-xs text-[11px] leading-relaxed text-[#edeae2]/75">
              Аэрофото:{" "}
              {[LAND_PHOTOS[0], LAND_PHOTOS[2]].map((photo, index) => (
                <span key={photo.href}>
                  {index > 0 ? " · " : null}
                  <a
                    href={photo.href}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-white/30 underline-offset-2 hover:text-[#d7be98]"
                  >
                    {photo.credit}, {photo.source}
                  </a>
                </span>
              ))}
              . Лицензия Pexels, коммерческое использование.
            </p>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}
