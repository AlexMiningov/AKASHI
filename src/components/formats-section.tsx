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
      className="border-b border-[#141518]/10 bg-stone-surface py-20 text-stone-ink sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.22em] text-brass-deep uppercase">
            03 / Форматы взаимодействия
          </p>
          <RiseText
            text="От одной сессии до долгосрочного партнёрства"
            className="mt-4 max-w-3xl font-serif text-4xl font-normal leading-[1.02] text-stone-ink sm:text-6xl"
          />
          <p className="mt-6 max-w-xl text-sm leading-[1.8] font-light text-stone-muted">
            Каждый масштаб задачи требует своей глубины включения. Вход почти всегда
            начинается с установочной диагностики, чтобы сверить контекст и точность
            взаимодействия.
          </p>
        </Reveal>

        <div className="mt-16 border-t border-[#141518]/12">
          {FORMATS.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 80}>
              <article className="grid gap-6 border-b border-[#141518]/12 py-8 sm:grid-cols-12 sm:gap-8 sm:py-10">
                <div className="sm:col-span-4">
                  <p className="font-mono text-sm tracking-[0.2em] text-brass-deep">
                    {item.index}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl font-normal text-stone-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs tracking-[0.14em] text-stone-muted uppercase">
                    {item.category}
                    <span className="mx-2 text-brass-deep/40">/</span>
                    {item.duration}
                  </p>
                  {item.recommended ? (
                    <p className="mt-4 text-[11px] tracking-[0.16em] text-brass-deep uppercase">
                      Рекомендуемый первый шаг
                    </p>
                  ) : null}
                </div>

                <div className="sm:col-span-6">
                  <p className="text-sm leading-[1.8] text-stone-ink/90">
                    {item.essence}
                  </p>
                  <p className="mt-3 text-sm leading-[1.8] text-stone-muted">
                    {item.audience}
                  </p>
                </div>

                <div className="flex items-end sm:col-span-2 sm:justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectFormatForInquiry(item.id)}
                    className="text-[11px] tracking-[0.16em] text-brass-deep uppercase underline decoration-brass-deep/30 underline-offset-4 transition-colors duration-700 hover:text-stone-ink"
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
