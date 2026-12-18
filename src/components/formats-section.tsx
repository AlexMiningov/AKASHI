"use client";

import { SectionMark } from "@/components/section-mark";
import { FORMATS, type FormatId } from "@/lib/content";

interface FormatsSectionProps {
  onSelectFormatForInquiry: (format: FormatId) => void;
}

export function FormatsSection({ onSelectFormatForInquiry }: FormatsSectionProps) {
  return (
    <section id="formats" className="bg-[#111111] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionMark>03 / Форматы взаимодействия</SectionMark>
        <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-[1.05] font-medium tracking-[-0.03em] text-[#f4f4f2] sm:text-5xl">
          От одной сессии до долгосрочного партнёрства
        </h2>
        <p className="mt-5 max-w-xl text-sm leading-[1.75] text-[#9b9b9b]">
          Каждый масштаб задачи требует своей глубины включения. Вход почти всегда
          начинается с установочной диагностики, чтобы сверить контекст и точность
          взаимодействия.
        </p>

        <div className="mt-12 space-y-4">
          {FORMATS.map((item, index) => (
            <article
              key={item.id}
              className="rounded-2xl border border-white/12 bg-[#151515] p-5 sm:p-6"
              style={{
                width: `calc(100% - ${index * 18}px)`,
                marginLeft: index * 18,
              }}
            >
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#D7BC8A] font-mono text-xs font-medium text-[#141414]">
                  {item.index}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-2xl font-medium tracking-[-0.02em] text-[#f4f4f2]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs tracking-[0.12em] text-[#9b9b9b] uppercase">
                    {item.category}
                    {item.prices ? null : (
                      <>
                        <span className="mx-2 text-white/25">/</span>
                        <span className="text-[#D7BC8A]">{item.duration}</span>
                      </>
                    )}
                  </p>
                  {item.prices ? (
                    <ul className="mt-3 space-y-1">
                      {item.prices.map((price) => (
                        <li key={price.amount} className="text-sm text-[#d4d4d4]">
                          <span className="font-medium text-[#D7BC8A]">{price.amount}</span>
                          <span className="text-[#9b9b9b]"> · {price.detail}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {item.recommended ? (
                    <p className="mt-3 text-[11px] tracking-[0.14em] text-[#D7BC8A] uppercase">
                      Рекомендуемый первый шаг
                    </p>
                  ) : null}
                  <p className="mt-3 text-sm leading-[1.7] text-[#d4d4d4]">{item.essence}</p>
                  <p className="mt-2 text-sm leading-[1.7] text-[#9b9b9b]">{item.audience}</p>
                  <button
                    type="button"
                    onClick={() => onSelectFormatForInquiry(item.id)}
                    className="mt-4 text-[12px] font-medium text-[#D7BC8A] underline decoration-[#D7BC8A]/40 underline-offset-4"
                  >
                    Выбрать
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
