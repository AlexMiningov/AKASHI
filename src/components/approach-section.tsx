import { Check, Minus } from "lucide-react";
import { RiseText } from "@/components/rise-text";
import { PROCESS_STEPS, ROLE_BOUNDARIES, SITE_META } from "@/lib/content";

export function ApproachSection() {
  return (
    <section
      id="approach"
      className="border-b border-border/80 bg-[#0D0F13] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.18em] text-brass uppercase">
              01 / Принцип работы
            </p>
            <RiseText
              text="Внешний навигатор, а не временный сотрудник"
              className="mt-3 font-serif text-3xl font-normal leading-tight text-foreground sm:text-4xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Чёткие границы роли позволяют за несколько часов сделать то, на
              что внутри операционной рутины уходят месяцы.
            </p>
          </div>

          <div className="lg:col-span-8">
            <blockquote className="border-l border-brass/60 pl-6 sm:pl-8">
              <p className="font-serif text-2xl leading-[1.35] font-normal text-foreground sm:text-[1.85rem]">
                «{SITE_META.keyPrinciple}»
              </p>
            </blockquote>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="border border-border/80 bg-[#12151B] p-6">
                <p className="font-mono text-[11px] tracking-[0.15em] text-brass uppercase">
                  В какой роли я вхожу
                </p>
                <ul className="mt-4 space-y-3">
                  {ROLE_BOUNDARIES.inScope.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                    >
                      <Check className="mt-1 size-3.5 shrink-0 text-brass" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-border/80 bg-[#101217] p-6">
                <p className="font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase">
                  Чем я не занимаюсь
                </p>
                <ul className="mt-4 space-y-3">
                  {ROLE_BOUNDARIES.outOfScope.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                    >
                      <Minus className="mt-1 size-3.5 shrink-0 text-muted-foreground/70" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-border/80 pt-14">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <p className="font-mono text-[11px] tracking-[0.18em] text-brass uppercase">
              Как мы работаем
            </p>
            <p className="text-sm text-muted-foreground">
              Без шаблонов и лишней суеты — логика каждого взаимодействия
            </p>
          </div>

          <div className="grid gap-px border border-border/80 bg-border/80 md:grid-cols-3">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.index}
                className="flex flex-col justify-between bg-[#101217] p-7 sm:p-8"
              >
                <span className="font-mono text-xs tracking-[0.16em] text-brass">
                  ШАГ {step.index}
                </span>
                <div className="mt-6">
                  <h3 className="font-serif text-2xl font-normal text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
