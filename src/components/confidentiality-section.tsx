import { Lock, Shield } from "lucide-react";
import { CONFIDENTIALITY_PILLARS } from "@/lib/content";

export function ConfidentialitySection() {
  return (
    <section
      id="confidentiality"
      className="border-b border-border/80 bg-[#0B0C0E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-brass uppercase">
              <Lock className="size-3.5" />
              <span>05 / Конфиденциальность и этика</span>
            </div>

            <h2 className="mt-4 font-serif text-3xl font-normal leading-tight text-foreground sm:text-5xl">
              Закрытый контур и живая этика
            </h2>

            <p className="mt-5 text-sm leading-[1.75] text-muted-foreground sm:text-base">
              Большинство проектов, партнёрских переговоров и личных переходов, в
              которых я участвую, касаются чувствительных решений и не подлежат
              публичной огласке. Поэтому на этом сайте нет витрины с именами
              клиентов, цифрами компаний и чужими историями.
            </p>

            <div className="mt-7 flex items-start gap-3 border border-brass/30 bg-[#12151B] p-4 text-xs leading-relaxed text-foreground/85">
              <Shield className="mt-0.5 size-4 shrink-0 text-brass" />
              <span>
                Лучшее доказательство точности — сама установочная диагностика:
                за 1,5 часа вы на собственной задаче видите глубину разбора и
                ясность предложенного вектора.
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-5 lg:col-span-7">
            {CONFIDENTIALITY_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="border border-border/80 bg-[#101217] p-6 sm:p-7"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs tracking-[0.16em] text-brass">
                    {pillar.index}
                  </span>
                  <h3 className="font-serif text-2xl font-normal text-foreground">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-3 pl-8 text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
