"use client";

import { SectionMark } from "@/components/section-mark";
import { DIRECTIONS, type DirectionId } from "@/lib/content";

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
    <section id="directions" className="bg-[#111111] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionMark>02 / Направления работы</SectionMark>
        <div className="mt-5 grid items-end gap-6 lg:grid-cols-12">
          <h2 className="font-serif text-4xl leading-[1.05] font-medium tracking-[-0.03em] text-[#f4f4f2] sm:text-5xl lg:col-span-7">
            Одна оптика — три масштаба
          </h2>
          <p className="text-sm leading-[1.75] text-[#9b9b9b] lg:col-span-5">
            Бизнес, пространство на земле и внутреннее состояние лидера подчиняются
            одним законам архитектуры. Перекос в одном уровне неизбежно отражается на
            остальных — поэтому я работаю с тем контуром, где сейчас находится главная
            точка напряжения.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {DIRECTIONS.map((dir) => {
            const selected = activeDirection === dir.id;
            return (
              <button
                key={dir.id}
                type="button"
                onClick={() => onActiveDirectionChange(dir.id)}
                className={`rounded-2xl border p-6 text-left transition-colors duration-500 ${
                  selected
                    ? "border-[#D7BC8A]/70 bg-[#171717]"
                    : "border-white/12 bg-[#141414] hover:border-white/25"
                }`}
              >
                <span className="font-mono text-sm text-[#D7BC8A]">{dir.index}</span>
                <span className="mt-8 block font-serif text-2xl font-medium tracking-[-0.02em] text-[#f4f4f2]">
                  {dir.shortTitle}
                </span>
                <span className="mt-3 block text-sm leading-[1.65] text-[#9b9b9b]">
                  {dir.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        {DIRECTIONS.filter((dir) => dir.id === activeDirection).map((dir) => (
          <div key={dir.id} className="mt-8 rounded-2xl border border-white/12 p-6 sm:p-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h3 className="font-serif text-3xl font-medium tracking-[-0.02em] text-[#f4f4f2]">
                  {dir.title}
                </h3>
                <p className="mt-4 text-sm leading-[1.75] text-[#d2d2d2]">{dir.lead}</p>
                <p className="mt-4 text-sm leading-[1.75] text-[#9b9b9b]">{dir.audience}</p>
                <button
                  type="button"
                  onClick={() => onSelectDirectionForInquiry(dir.id)}
                  className="mt-7 inline-flex h-11 items-center rounded-full bg-[#D7BC8A] px-5 text-[13px] font-medium text-[#141414] transition-colors duration-500 hover:bg-[#E6D0A4]"
                >
                  {dir.ctaLabel}
                </button>
              </div>
              <div className="lg:col-span-7">
                {dir.services.map((service, idx) => (
                  <div key={service.title} className="border-t border-white/10 py-5 first:border-t-0 first:pt-0">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] text-[#D7BC8A]">
                        {dir.index}.{idx + 1}
                      </span>
                      <h4 className="font-serif text-xl font-medium text-[#f4f4f2]">
                        {service.title}
                      </h4>
                    </div>
                    <p className="mt-2 pl-9 text-sm leading-[1.7] text-[#9b9b9b]">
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
