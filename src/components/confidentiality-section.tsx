import { RiseText } from "@/components/rise-text";
import { CONFIDENTIALITY_PILLARS } from "@/lib/content";

export function ConfidentialitySection() {
  return (
    <section
      id="confidentiality"
      className="relative overflow-hidden border-b border-border/70 bg-[#0B0C0E] py-28 sm:py-40"
    >
      <div className="draft-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
        <p className="font-mono text-[11px] tracking-[0.22em] text-[#c6a67b]/70 uppercase">
          05 / Конфиденциальность
        </p>
        <RiseText
          text="Закрытый контур"
          className="mt-6 font-serif text-4xl font-normal leading-[1.08] text-foreground sm:text-6xl"
        />
        <div className="draft-rule mt-8 max-w-[8rem] opacity-70" />
        <p className="mt-10 max-w-xl text-sm leading-[1.9] font-light text-muted-foreground">
          Имена, архитектура компаний и личные переходы не публикуются. По запросу
          работа фиксируется соглашением о неразглашении.
        </p>

        <div className="mt-16 space-y-12">
          {CONFIDENTIALITY_PILLARS.map((pillar) => (
            <div key={pillar.index}>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#c6a67b]/60">
                {pillar.index}
              </p>
              <h3 className="mt-3 font-serif text-2xl font-normal text-foreground/90">
                {pillar.title}
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-[1.85] text-muted-foreground">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
