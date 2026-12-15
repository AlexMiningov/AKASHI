"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
    <section
      id="directions"
      className="border-b border-border/80 bg-[#0B0C0E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.18em] text-brass uppercase">
            02 / Направления работы
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-foreground sm:text-5xl">
            Одна оптика — три масштаба
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Бизнес, пространство на земле и внутреннее состояние лидера подчиняются
            одним законам архитектуры. Перекос в одном уровне неизбежно отражается на
            остальных — поэтому я работаю с тем контуром, где сейчас находится главная
            точка напряжения.
          </p>
        </div>

        <Tabs
          value={activeDirection}
          onValueChange={(val) => {
            if (val === "business" || val === "space" || val === "personal") {
              onActiveDirectionChange(val);
            }
          }}
          className="mt-12 gap-8"
        >
          <TabsList
            variant="line"
            className="grid h-auto w-full grid-cols-1 gap-2 border-b border-border/80 bg-transparent p-0 pb-3 sm:grid-cols-3 sm:gap-4 sm:pb-0"
          >
            {DIRECTIONS.map((dir) => (
              <TabsTrigger
                key={dir.id}
                value={dir.id}
                className="group h-auto flex-col items-start justify-start rounded-none border border-border/70 bg-[#111318] px-5 py-4 text-left whitespace-normal text-muted-foreground transition-all hover:border-brass/40 hover:text-foreground data-active:border-brass data-active:bg-[#161920] data-active:text-foreground sm:border-x-0 sm:border-t-0 sm:border-b-2 sm:border-b-transparent sm:bg-transparent sm:px-2 sm:pt-2 sm:pb-5 sm:hover:bg-transparent sm:data-active:border-b-brass sm:data-active:bg-transparent"
              >
                <span className="font-mono text-[11px] tracking-[0.16em] text-brass/80 group-data-active:text-brass">
                  {dir.index}
                </span>
                <span className="mt-1.5 font-serif text-xl font-medium text-inherit sm:text-2xl">
                  {dir.shortTitle}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>

          {DIRECTIONS.map((dir) => (
            <TabsContent key={dir.id} value={dir.id} className="mt-2">
              <div className="grid gap-8 border border-border/80 bg-[#101217] p-6 sm:p-10 lg:grid-cols-12 lg:gap-10">
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <span className="font-mono text-[11px] tracking-[0.18em] text-brass uppercase">
                      Направление {dir.index}
                    </span>
                    <h3 className="mt-3 font-serif text-3xl font-normal leading-snug text-foreground">
                      {dir.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-foreground/85">
                      {dir.lead}
                    </p>

                    <div className="mt-6 border-l border-brass/50 pl-4">
                      <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                        Кому подходит
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {dir.audience}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 lg:border-t lg:border-border/70">
                    <Button
                      type="button"
                      onClick={() => onSelectDirectionForInquiry(dir.id)}
                      className="h-11 w-full rounded-sm bg-brass px-5 text-xs font-medium tracking-[0.09em] text-[#0B0C0E] uppercase hover:bg-brass-soft sm:w-auto"
                    >
                      <span>{dir.ctaLabel}</span>
                      <ArrowRight className="ml-1.5 size-4" />
                    </Button>
                  </div>
                </div>

                <div className="divide-y divide-border/70 border-t border-border/70 pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  {dir.services.map((service, idx) => (
                    <div
                      key={service.title}
                      className="py-5 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[11px] text-brass/85">
                          {dir.index}.{idx + 1}
                        </span>
                        <h4 className="font-serif text-xl font-medium text-foreground sm:text-[1.35rem]">
                          {service.title}
                        </h4>
                      </div>
                      <p className="mt-2 pl-8 text-sm leading-relaxed text-muted-foreground">
                        {service.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
