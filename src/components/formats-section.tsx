"use client";

import { FORMATS, type FormatId } from "@/lib/content";
import { Reveal } from "@/components/reveal";
import { RiseText } from "@/components/rise-text";

interface FormatsSectionProps {
  onSelectFormatForInquiry: (format: FormatId) => void;
}

export function FormatsSection({
  onSelectFormatForInquiry,
}: FormatsSectionProps) {
  return (
    <section
      id="formats"
      className="relative overflow-hidden border-b border-border/70 bg-[#0D0F13] py-24 sm:py-32"
    >
      <div className="draft-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#c6a67b]/80 uppercase">
            03 / Форматы взаимодействия
          </p>
          <RiseText
            text="От одной сессии до долгосрочного партнёрства"
            className="mt-4 max-w-3xl font-serif text-4xl font-normal leading-[1.05] text-foreground sm:text-6xl"
          />
          <div className="draft-rule mt-6 max-w-[12rem]" />
          <p className="mt-6 max-w-xl text-sm leading-[1.8] font-light text-muted-foreground">
            Каждый масштаб задачи требует своей глубины включения. Вход почти всегда
            начинается с установочной диагностики, чтобы сверить контекст и точность
            взаимодействия.
          </p>
        </Reveal>

        <div className="mt-16 border-t border-[#c6a67b]/25">
          {FORMATS.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 80}>
              <article className="grid gap-6 border-b border-[#c6a67b]/20 py-8 sm:grid-cols-12 sm:gap-8 sm:py-10">
                <div className="sm:col-span-4">
                  <p className="font-mono text-sm tracking-[0.2em] text-[#c6a67b]">
                    {item.index}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl font-normal text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs tracking-[0.14em] text-muted-foreground uppercase">
                    {item.category}
                    <span className="mx-2 text-[#c6a67b]/40">/</span>
                    {item.duration}
                  </p>
                  {item.recommended ? (
                    <p className="mt-4 text-[11px] tracking-[0.16em] text-[#c6a67b]/80 uppercase">
                      Рекомендуемый первый шаг
                    </p>
                  ) : null}
                </div>

                <div className="sm:col-span-6">
                  <p className="text-sm leading-[1.8] text-foreground/90">
                    {item.essence}
                  </p>
                  <p className="mt-3 text-sm leading-[1.8] text-muted-foreground">
                    {item.audience}
                  </p>
                </div>

                <div className="flex items-end sm:col-span-2 sm:justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectFormatForInquiry(item.id)}
                    className="text-[11px] tracking-[0.16em] text-[#c6a67b] uppercase underline decoration-[#c6a67b]/30 underline-offset-4 transition-colors duration-700 hover:text-[#edeae2]"
                  >
                    Выбрать
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
