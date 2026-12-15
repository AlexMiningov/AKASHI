"use client";

import { ArrowUpRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FORMATS, type FormatId } from "@/lib/content";

interface FormatsSectionProps {
  onSelectFormatForInquiry: (format: FormatId) => void;
}

export function FormatsSection({
  onSelectFormatForInquiry,
}: FormatsSectionProps) {
  return (
    <section
      id="formats"
      className="border-b border-border/80 bg-[#0D0F13] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] tracking-[0.18em] text-brass uppercase">
              03 / Форматы взаимодействия
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-foreground sm:text-5xl">
              От одной сессии до долгосрочного партнёрства
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Каждый масштаб задачи требует своей глубины включения. Вход почти всегда
            начинается с установочной диагностики, чтобы сверить контекст и точность
            взаимодействия.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {FORMATS.map((item) => (
            <article
              key={item.id}
              className={`group relative flex flex-col justify-between border p-7 transition-colors sm:p-8 ${
                item.recommended
                  ? "border-brass/55 bg-[#13161D]"
                  : "border-border/80 bg-[#101217] hover:border-brass/35"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs tracking-[0.16em] text-brass">
                      {item.index}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                      {item.category}
                    </span>
                  </div>
                  {item.recommended && (
                    <Badge className="rounded-xs border border-brass/40 bg-brass/15 px-2.5 py-0.5 font-mono text-[10px] font-normal tracking-[0.14em] text-brass uppercase">
                      Рекомендуемый первый шаг
                    </Badge>
                  )}
                </div>

                <h3 className="mt-5 font-serif text-2xl font-normal text-foreground sm:text-[1.85rem]">
                  {item.title}
                </h3>

                <div className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-brass/90">
                  <Clock className="size-3.5" />
                  <span>{item.duration}</span>
                </div>

                <div className="mt-6 space-y-4 border-t border-border/70 pt-5 text-sm leading-relaxed">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                      Суть формата
                    </p>
                    <p className="mt-1.5 text-foreground/90">{item.essence}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                      Кому и когда подходит
                    </p>
                    <p className="mt-1.5 text-muted-foreground">
                      {item.audience}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4">
                <Button
                  type="button"
                  variant={item.recommended ? "default" : "outline"}
                  onClick={() => onSelectFormatForInquiry(item.id)}
                  className={
                    item.recommended
                      ? "h-10 w-full justify-between rounded-sm bg-brass px-4 text-xs font-medium tracking-[0.08em] text-[#0B0C0E] uppercase hover:bg-brass-soft"
                      : "h-10 w-full justify-between rounded-sm border-border bg-transparent px-4 text-xs font-medium tracking-[0.08em] text-foreground uppercase hover:border-brass/50 hover:bg-white/[0.03]"
                  }
                >
                  <span>Выбрать этот формат</span>
                  <ArrowUpRight className="size-4" />
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
