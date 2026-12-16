import { SectionMark } from "@/components/section-mark";
import { CONFIDENTIALITY_PILLARS } from "@/lib/content";

export function ConfidentialitySection() {
  return (
    <section id="confidentiality" className="bg-[#111111] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionMark>05 / Конфиденциальность</SectionMark>
        <h2 className="mt-5 max-w-xl font-serif text-4xl leading-[1.05] font-medium tracking-[-0.03em] text-[#f4f4f2] sm:text-5xl">
          Закрытый контур
        </h2>
        <p className="mt-5 max-w-xl text-sm leading-[1.8] text-[#9b9b9b]">
          Имена, архитектура компаний и личные переходы не публикуются. По запросу
          работа фиксируется соглашением о неразглашении.
        </p>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {CONFIDENTIALITY_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="rounded-2xl border border-white/12 bg-[#151515] p-6"
            >
              <span className="font-mono text-[11px] text-[#D7BC8A]">{pillar.index}</span>
              <h3 className="mt-5 font-serif text-xl font-medium text-[#f4f4f2]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-[#9b9b9b]">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
