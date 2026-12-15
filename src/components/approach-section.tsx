import { Check, Minus } from "lucide-react";
import { RiseText } from "@/components/rise-text";
import { PROCESS_STEPS, ROLE_BOUNDARIES, SITE_META } from "@/lib/content";

export function ApproachSection() {
  return (
    <section
      id="approach"
      className="border-b border-[#141518]/10 bg-stone-surface py-20 text-stone-ink sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.18em] text-brass-deep uppercase">
              01 / Принцип работы
            </p>
            <RiseText
              text="Внешний навигатор, а не временный сотрудник"
              className="mt-3 font-serif text-4xl font-normal leading-[1.02] text-stone-ink sm:text-5xl"
            />
            <p className="mt-5 max-w-md text-sm leading-[1.8] text-stone-muted">
              Чёткие границы роли позволяют за несколько часов сделать то, на
              что внутри операционной рутины уходят месяцы.
            </p>
            <blockquote className="mt-8 max-w-md border-l border-brass-deep/50 pl-5">
              <p className="font-serif text-2xl leading-[1.35] font-normal text-stone-ink">
                «{SITE_META.keyPrinciple}»
              </p>
            </blockquote>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <p className="font-mono text-[11px] tracking-[0.18em] text-brass-deep uppercase">
                Как мы работаем
              </p>
              <p className="text-sm text-stone-muted">
                Без шаблонов и лишней суеты — логика каждого взаимодействия
              </p>
            </div>
            <div className="space-y-3">
              {PROCESS_STEPS.map((step) => {
                const featured = step.index === "02";
                return (
                  <article
                    key={step.index}
                    className={
                      featured
                        ? "rounded-3xl bg-[#141518] px-6 py-7 text-[#edeae2] sm:px-8"
                        : "rounded-3xl border border-[#141518]/10 bg-white/55 px-6 py-6 sm:px-8"
                    }
                  >
                    <p
                      className={`font-mono text-[11px] tracking-[0.16em] uppercase ${
                        featured ? "text-[#d7be98]" : "text-brass-deep"
                      }`}
                    >
                      ШАГ {step.index}
                    </p>
                    <h3
                      className={`mt-3 font-serif text-2xl font-normal ${
                        featured ? "text-[#edeae2]" : "text-stone-ink"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-[1.75] ${
                        featured ? "text-[#edeae2]/75" : "text-stone-muted"
                      }`}
                    >
                      {step.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-[#141518]/10 pt-12 sm:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] tracking-[0.15em] text-brass-deep uppercase">
              В какой роли я вхожу
            </p>
            <ul className="mt-5 space-y-3">
              {ROLE_BOUNDARIES.inScope.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-ink"
                >
                  <Check className="mt-1 size-3.5 shrink-0 text-brass-deep" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-[0.15em] text-stone-muted uppercase">
              Чем я не занимаюсь
            </p>
            <ul className="mt-5 space-y-3">
              {ROLE_BOUNDARIES.outOfScope.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-muted"
                >
                  <Minus className="mt-1 size-3.5 shrink-0 text-stone-muted" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
