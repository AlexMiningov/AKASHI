import { SectionMark } from "@/components/section-mark";
import { Starfield } from "@/components/starfield";
import { SITE_META, type DirectionId } from "@/lib/content";

interface HeroSectionProps {
  onBookDiagnostic: () => void;
  onJumpToDirection?: (direction: Exclude<DirectionId, "partnership">) => void;
}

export function HeroSection({ onBookDiagnostic }: HeroSectionProps) {
  return (
    <section id="top" className="relative overflow-hidden bg-[#111111]">
      <Starfield />
      <div className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-4xl flex-col items-center justify-center px-5 py-24 text-center sm:px-8">
        <SectionMark>Архитектор систем и пространств</SectionMark>
        <h1 className="mt-6 font-serif text-[2.4rem] leading-[1.12] font-medium tracking-[-0.03em] text-[#f4f4f2] sm:text-5xl lg:text-[4.2rem]">
          Помогаю увидеть <span className="text-[#D7BC8A]">суть</span>, убрать лишнее
          и превратить смелую идею в{" "}
          <span className="text-[#D7BC8A]">устойчивую реальность</span>
        </h1>
        <p className="mt-6 max-w-xl text-sm leading-[1.7] text-[#9b9b9b] sm:text-base">
          {SITE_META.heroSubtitle}
        </p>
        <button
          type="button"
          onClick={onBookDiagnostic}
          className="mt-9 inline-flex h-11 items-center rounded-full bg-[#D7BC8A] px-6 text-[13px] font-medium text-[#141414] transition-colors duration-500 hover:bg-[#E6D0A4]"
        >
          Назначить диагностику
        </button>
      </div>
    </section>
  );
}
