import Image from "next/image";
import { SectionMark } from "@/components/section-mark";
import { PROCESS_STEPS, ROLE_BOUNDARIES, SITE_META } from "@/lib/content";

const STORY_LINES = [
  "Я не подменяю собой команду и не занимаюсь микроменеджментом.",
  "Я вхожу в проект как навигатор: нахожу точку дисбаланса,",
  "выстраиваю архитектуру решения и задаю точный вектор,",
  "который экономит месяцы работы и ресурсы.",
] as const;

export function ApproachSection() {
  return (
    <section id="approach" className="bg-[#111111] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionMark>01 / Принцип работы</SectionMark>
        <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
          <h2 className="font-serif text-4xl leading-[1.05] font-medium tracking-[-0.03em] text-[#f4f4f2] sm:text-5xl lg:col-span-7">
            Внешний навигатор, а не временный сотрудник
          </h2>
          <p className="text-sm leading-[1.75] text-[#9b9b9b] lg:col-span-5">
            Чёткие границы роли позволяют за несколько часов сделать то, на что
            внутри операционной рутины уходят месяцы.
          </p>
        </div>

        <div className="relative mt-14">
          <div className="pointer-events-none absolute top-8 right-6 left-[36%] hidden h-px bg-white/15 lg:block" />
          <div className="pointer-events-none absolute top-8 bottom-16 left-[66%] hidden w-px bg-white/15 lg:block" />
          <div className="grid gap-4 lg:grid-cols-12">
            <article className="rounded-2xl border border-white/12 bg-[#161616] p-6 lg:col-span-4 lg:row-span-2">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#E4F56B] uppercase">
                В какой роли я вхожу
              </p>
              <p className="mt-4 text-sm leading-[1.7] text-[#c8c8c8]">
                {ROLE_BOUNDARIES.inScope[0]}
              </p>
            </article>
            {ROLE_BOUNDARIES.inScope.slice(1).map((item, index) => (
              <article
                key={item}
                className={`rounded-2xl border border-white/12 bg-[#141414] p-5 lg:col-span-4 ${
                  index === 1 ? "lg:mt-10" : ""
                }`}
              >
                <span className="font-mono text-[11px] text-[#E4F56B]">
                  0{index + 2}
                </span>
                <p className="mt-3 text-sm leading-[1.7] text-[#d7d7d7]">{item}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-4 border-t border-white/10 pt-6">
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#9b9b9b] uppercase">
            Чем я не занимаюсь
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {ROLE_BOUNDARIES.outOfScope.map((item) => (
              <p
                key={item}
                className="border-l border-[#E4F56B]/70 py-1 pl-4 text-sm leading-[1.65] text-[#9b9b9b]"
              >
                {item}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-24 grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="space-y-3 font-serif text-[1.65rem] leading-[1.25] font-medium tracking-[-0.03em] text-[#f4f4f2] sm:text-4xl">
              {STORY_LINES.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
          <figure className="flex items-center gap-4 lg:col-span-4 lg:justify-end">
            <Image
              src="/images/portrait.webp"
              alt="Андрей Акаши"
              width={72}
              height={72}
              className="size-16 rounded-full object-cover object-[center_18%]"
            />
            <figcaption>
              <p className="text-sm font-medium text-[#f4f4f2]">{SITE_META.brandName}</p>
              <p className="mt-1 max-w-[14rem] text-xs leading-relaxed text-[#9b9b9b]">
                {SITE_META.roles.join(" · ")}
              </p>
            </figcaption>
          </figure>
        </div>

        <div className="mt-24">
          <SectionMark>Как мы работаем</SectionMark>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9b9b9b]">
            Без шаблонов и лишней суеты — логика каждого взаимодействия
          </p>
          <div className="relative mt-12">
            <div className="absolute top-2 bottom-2 left-[7px] w-px bg-white/15 md:left-1/2" />
            <ol className="space-y-14">
              {PROCESS_STEPS.map((step, index) => {
                const right = index % 2 === 1;
                const body = (
                  <div className={right ? "md:pl-12" : "md:pr-12 md:text-right"}>
                    <p className="font-mono text-[11px] tracking-[0.16em] text-[#E4F56B]">
                      ШАГ {step.index}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-medium tracking-[-0.02em] text-[#f4f4f2]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.7] text-[#9b9b9b]">
                      {step.description}
                    </p>
                  </div>
                );
                return (
                  <li key={step.index} className="relative pl-10 md:grid md:grid-cols-2 md:pl-0">
                    <span className="absolute top-1.5 left-0 size-3.5 rounded-full border-2 border-[#111111] bg-[#E4F56B] md:left-1/2 md:-translate-x-1/2" />
                    {right ? <div className="hidden md:block" /> : body}
                    {right ? body : <div className="hidden md:block" />}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
