import { RiseText } from "@/components/rise-text";
import { RESULTS } from "@/lib/content";

export function ResultsSection() {
  return (
    <section
      id="results"
      className="border-b border-[#141518]/12 bg-stone-surface py-20 text-stone-ink sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] tracking-[0.18em] text-brass-deep uppercase">
              04 / Результаты работы
            </p>
            <RiseText
              text="Что меняется после калибровки"
              className="mt-3 font-serif text-3xl font-normal leading-tight text-stone-ink sm:text-5xl"
            />
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm leading-relaxed text-stone-muted sm:text-base">
              Итог нашей работы — не вдохновляющий разговор, который забывается через
              два дня, а устойчивая архитектура решений, экономящая месяцы сил,
              времени и ресурсов.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-px border border-[#141518]/14 bg-[#141518]/14 sm:grid-cols-2">
          {RESULTS.map((item) => (
            <div
              key={item.index}
              className="flex flex-col justify-between bg-stone-surface p-7 sm:p-10"
            >
              <span className="font-mono text-xs tracking-[0.18em] text-brass-deep">
                {item.index}
              </span>
              <div className="mt-8">
                <h3 className="font-serif text-2xl font-medium text-stone-ink sm:text-[1.85rem]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-muted sm:text-[15px]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
