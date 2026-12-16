import { SectionMark } from "@/components/section-mark";
import { RESULTS } from "@/lib/content";

export function ResultsSection() {
  return (
    <section id="results" className="bg-[#111111] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionMark>04 / Результаты работы</SectionMark>
        <div className="mt-5 grid items-end gap-6 lg:grid-cols-12">
          <h2 className="font-serif text-4xl leading-[1.05] font-medium tracking-[-0.03em] text-[#f4f4f2] sm:text-5xl lg:col-span-7">
            Что меняется после калибровки
          </h2>
          <p className="text-sm leading-[1.75] text-[#9b9b9b] lg:col-span-5">
            Итог нашей работы — не вдохновляющий разговор, который забывается через
            два дня, а устойчивая архитектура решений, экономящая месяцы сил, времени
            и ресурсов.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {RESULTS.map((item) => (
            <article
              key={item.index}
              className="rounded-2xl border border-white/12 bg-[#151515] p-6 sm:p-8"
            >
              <span className="font-mono text-sm text-[#E4F56B]">{item.index}</span>
              <h3 className="mt-8 font-serif text-2xl font-medium tracking-[-0.02em] text-[#f4f4f2]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-[#9b9b9b]">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
