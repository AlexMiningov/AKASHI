"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Phone, Send } from "lucide-react";
import { ContactSection } from "@/components/contact-section";
import { scrollToId, SmoothScroll } from "@/components/smooth-scroll";
import {
  CONFIDENTIALITY_PILLARS,
  DIRECTIONS,
  FORMATS,
  PROCESS_STEPS,
  RESULTS,
  SITE_META,
  type FormatId,
} from "@/lib/content";
import type {
  InquiryDirectionValue,
  InquiryFormatValue,
} from "@/lib/inquiry";

const card =
  "rounded-[28px] border border-white/10 bg-black/45 p-5 text-white shadow-[0_16px_50px_rgba(0,0,0,0.28)] backdrop-blur-xl";

export function ProfilePage() {
  const [direction, setDirection] = useState<InquiryDirectionValue>("business");
  const [format, setFormat] = useState<InquiryFormatValue>("diagnostic");
  const [openDirection, setOpenDirection] = useState(DIRECTIONS[0].id);

  const portraitRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const settle = () => {
      const portrait = portraitRef.current;
      if (portrait) {
        const shift = Math.min(window.scrollY * 0.12, 140);
        portrait.style.transform = `translate3d(0, ${shift}px, 0) scale(1.08)`;
      }

      const cards = stackRef.current?.querySelectorAll<HTMLElement>("[data-settle]") ?? [];
      const view = window.innerHeight;
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const enter = Math.min(1, Math.max(0, (view - rect.top) / 220));
        const leave =
          card.dataset.settle === "soft"
            ? Math.min(1, Math.max(0, (140 - rect.bottom) / 240))
            : Math.min(1, Math.max(0, -rect.top / 180));
        const opacity = enter * (1 - leave * 0.42);
        const scale = 1 - leave * 0.05;
        const rise = (1 - enter) * 32;
        card.style.opacity = opacity.toFixed(3);
        card.style.transform = `translate3d(0, ${rise.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      });
    };

    settle();
    const lenis = window.__akashiLenis;
    if (lenis) {
      lenis.on("scroll", settle);
      return () => lenis.off("scroll", settle);
    }

    window.addEventListener("scroll", settle, { passive: true });
    return () => window.removeEventListener("scroll", settle);
  }, []);

  const chooseFormat = (id: FormatId) => {
    setFormat(id);
    if (id === "partnership") setDirection("partnership");
    scrollToId("contact");
  };

  return (
    <div className="relative min-h-screen bg-[#070707] text-white">
      <SmoothScroll />
      <div ref={portraitRef} className="pointer-events-none fixed inset-0 origin-center">
        <Image
          src="/images/portrait.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_18%] opacity-35 lg:opacity-[0.16]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/72 to-black lg:from-black/70 lg:via-black/88 lg:to-black" />
      </div>

      <main
        ref={stackRef}
        className="relative mx-auto flex w-full max-w-[460px] flex-col gap-3 px-4 py-6 sm:py-10 lg:max-w-[1400px] lg:gap-20 lg:px-10 lg:py-8"
      >
        <div className="flex flex-col gap-3 lg:grid lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2 lg:items-stretch lg:gap-12">
        <section
          data-settle
          className={`${card} flex items-center gap-4 lg:col-start-2 lg:row-start-1 lg:flex-col lg:items-start lg:justify-end lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none`}
        >
          <Image
            src="/images/portrait.webp"
            alt="Андрей Акаши"
            width={84}
            height={84}
            className="size-[72px] shrink-0 rounded-full object-cover object-[center_18%] lg:hidden"
          />
          <div className="min-w-0">
            <h1 className="font-serif text-[1.65rem] leading-none font-medium tracking-[-0.03em] lg:text-6xl lg:leading-[0.95] xl:text-7xl">
              {SITE_META.brandName}
            </h1>
            <p className="mt-2 text-[12px] leading-snug text-white/55 lg:mt-5 lg:max-w-xl lg:text-base lg:text-white/70">
              {SITE_META.roles.join(" · ")}
            </p>
            <p className="mt-8 hidden max-w-xl font-serif text-[2rem] leading-snug font-medium tracking-[-0.03em] lg:block">
              {SITE_META.tagline}
            </p>
          </div>
        </section>

        <section
          data-settle="soft"
          className="relative overflow-hidden rounded-[28px] border border-white/10 bg-black/30 shadow-[0_16px_50px_rgba(0,0,0,0.28)] lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:h-full lg:min-h-[640px]"
        >
          <div className="relative aspect-[4/5] lg:absolute lg:inset-0 lg:aspect-auto">
            <Image
              src="/images/portrait.webp"
              alt="Портрет Андрея Акаши"
              fill
              sizes="(min-width: 1024px) 680px, 460px"
              className="object-cover object-[center_16%]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/55 to-transparent p-5 pt-24 lg:hidden">
              <p className="font-serif text-[1.35rem] leading-snug font-medium tracking-[-0.03em]">
                {SITE_META.tagline}
              </p>
            </div>
          </div>
        </section>

        <section
          id="approach"
          data-settle
          className={`${card} lg:col-start-2 lg:row-start-2 lg:self-start lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none`}
        >
          <p className="text-[11px] tracking-[0.16em] text-white/40 uppercase">Деятельность</p>
          <p className="mt-3 text-[15px] leading-[1.65] text-white/85 lg:text-lg lg:leading-relaxed">
            {SITE_META.heroSubtitle}
          </p>
          <p className="mt-3 text-sm leading-[1.7] text-white/55 lg:mt-4 lg:text-base lg:leading-relaxed">
            {SITE_META.keyPrinciple}
          </p>
          <a
            href="#contact"
            className="mt-8 hidden h-11 items-center rounded-full bg-[#E4F56B] px-5 text-sm font-medium text-[#141414] lg:inline-flex"
          >
            Напишите лично
          </a>
        </section>
        </div>

        <section
          id="directions"
          data-settle
          className={`${card} lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none`}
        >
          <p className="text-[11px] tracking-[0.16em] text-white/40 uppercase lg:text-xs lg:tracking-[0.2em]">
            Одна оптика — три масштаба
          </p>
          <div className="mt-4 flex flex-col gap-2 lg:mt-8 lg:grid lg:grid-cols-3 lg:gap-4">
            {DIRECTIONS.map((dir) => {
              const open = openDirection === dir.id;
              return (
                <div
                  key={dir.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] lg:flex lg:flex-col lg:rounded-[28px] lg:bg-black/45 lg:p-6 lg:backdrop-blur-xl"
                >
                  <button
                    type="button"
                    onClick={() => setOpenDirection(dir.id)}
                    className="flex w-full min-w-0 items-center justify-between gap-3 px-4 py-3 text-left lg:pointer-events-none lg:px-0 lg:py-0"
                  >
                    <span className="min-w-0 text-sm font-medium break-words lg:font-serif lg:text-2xl lg:leading-tight lg:tracking-[-0.03em]">
                      <span className="mr-2 hidden text-sm text-[#E4F56B] lg:inline">{dir.index}</span>
                      {dir.shortTitle}
                    </span>
                    <span className="text-white/40 lg:hidden">{open ? "–" : "+"}</span>
                  </button>
                  <div className={`px-4 pb-4 lg:mt-4 lg:px-0 lg:pb-0 ${open ? "block" : "hidden"} lg:block`}>
                    <p className="text-sm leading-relaxed text-white/70">{dir.subtitle}</p>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">{dir.lead}</p>
                    <ul className="mt-3 space-y-2">
                      {dir.services.map((service) => (
                        <li key={service.title} className="text-[13px] leading-relaxed text-white/50">
                          <span className="text-white/80">{service.title}.</span> {service.description}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section
          data-settle
          className={`${card} lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none`}
        >
          <p className="text-[11px] tracking-[0.16em] text-white/40 uppercase lg:text-xs lg:tracking-[0.2em]">
            Как мы работаем
          </p>
          <ol className="mt-4 space-y-4 lg:mt-8 lg:grid lg:grid-cols-3 lg:gap-4 lg:space-y-0">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.index}
                className="lg:rounded-[28px] lg:border lg:border-white/10 lg:bg-black/45 lg:p-6 lg:backdrop-blur-xl"
              >
                <p className="text-sm font-medium lg:font-serif lg:text-2xl lg:tracking-[-0.03em]">
                  <span className="mr-2 text-[#E4F56B]">{step.index}</span>
                  {step.title}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-white/55 lg:mt-4 lg:text-sm">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="formats"
          data-settle
          className={`${card} lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none`}
        >
          <p className="text-[11px] tracking-[0.16em] text-white/40 uppercase lg:text-xs lg:tracking-[0.2em]">
            Форматы
          </p>
          <div className="mt-4 flex flex-col gap-2 lg:mt-8 lg:grid lg:grid-cols-2 lg:gap-4">
            {FORMATS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => chooseFormat(item.id)}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-left transition-colors hover:border-[#E4F56B]/50 lg:rounded-[28px] lg:bg-black/45 lg:p-6 lg:backdrop-blur-xl"
              >
                <span className="block text-sm font-medium lg:font-serif lg:text-2xl lg:tracking-[-0.03em]">
                  <span className="mr-2 hidden text-sm text-[#E4F56B] lg:inline">{item.index}</span>
                  {item.title}
                </span>
                <span className="mt-1 block text-[12px] text-white/45 lg:mt-3 lg:text-sm">
                  {item.category} · {item.duration}
                </span>
                <span className="mt-3 hidden text-sm leading-relaxed text-white/70 lg:block">
                  {item.essence}
                </span>
                <span className="mt-2 hidden text-[13px] leading-relaxed text-white/50 lg:block">
                  {item.audience}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section
          id="results"
          data-settle
          className="hidden lg:block"
        >
          <p className="text-xs tracking-[0.2em] text-white/40 uppercase">04 / Результаты работы</p>
          <h2 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] font-medium tracking-[-0.03em]">
            Что меняется после калибровки
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-[1.75] text-white/55">
            Итог нашей работы — не вдохновляющий разговор, который забывается через
            два дня, а устойчивая архитектура решений, экономящая месяцы сил, времени
            и ресурсов.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {RESULTS.map((item) => (
              <article
                key={item.index}
                className="rounded-[28px] border border-white/10 bg-black/45 p-6 backdrop-blur-xl"
              >
                <span className="text-sm text-[#E4F56B]">{item.index}</span>
                <h3 className="mt-6 font-serif text-2xl font-medium tracking-[-0.02em]">{item.title}</h3>
                <p className="mt-3 text-sm leading-[1.7] text-white/55">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="confidentiality"
          data-settle
          className={`${card} lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none`}
        >
          <p className="text-[11px] tracking-[0.16em] text-white/40 uppercase lg:text-xs lg:tracking-[0.2em]">
            Закрытый контур
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/60 lg:max-w-3xl lg:text-base">
            Имена, архитектура компаний и личные переходы не публикуются. По запросу
            работа фиксируется соглашением о неразглашении.
          </p>
          <ul className="mt-4 space-y-3 lg:mt-8 lg:grid lg:grid-cols-3 lg:gap-4 lg:space-y-0">
            {CONFIDENTIALITY_PILLARS.map((pillar) => (
              <li
                key={pillar.index}
                className="lg:rounded-[28px] lg:border lg:border-white/10 lg:bg-black/45 lg:p-6 lg:backdrop-blur-xl"
              >
                <p className="text-sm font-medium lg:font-serif lg:text-2xl lg:tracking-[-0.03em]">
                  <span className="mr-2 hidden text-sm text-[#E4F56B] lg:inline">{pillar.index}</span>
                  {pillar.title}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-white/50 lg:mt-4 lg:text-sm">
                  {pillar.description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section data-settle className={`${card} flex items-center justify-between gap-3 lg:hidden`}>
          <div>
            <p className="font-serif text-2xl leading-tight font-medium tracking-[-0.03em]">
              Напишите лично
            </p>
            <p className="mt-1 text-[13px] text-white/50">Telegram и два телефона</p>
          </div>
          <a
            href="#contact"
            className="inline-flex h-10 items-center rounded-full bg-[#E4F56B] px-4 text-sm font-medium text-[#141414]"
          >
            Открыть
          </a>
        </section>

        <div data-settle>
        <ContactSection
          embedded
          direction={direction}
          format={format}
          onDirectionChange={setDirection}
          onFormatChange={setFormat}
        />
        </div>

        <section data-settle className={`${card} text-center lg:hidden`}>
          <p className="font-serif text-3xl font-medium tracking-[-0.03em]">Связаться</p>
          <div className="mt-4 flex items-center justify-center gap-3">
            <a
              href={SITE_META.contacts.telegramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="grid size-11 place-items-center rounded-full border border-white/15 text-white/80 hover:text-[#E4F56B]"
            >
              <Send className="size-4" />
            </a>
            <a
              href={SITE_META.contacts.phoneByHref}
              aria-label="Телефон в Беларуси"
              className="grid size-11 place-items-center rounded-full border border-white/15 text-white/80 hover:text-[#E4F56B]"
            >
              <Phone className="size-4" />
            </a>
            <a
              href={SITE_META.contacts.phoneRuHref}
              aria-label="Телефон в России"
              className="grid size-11 place-items-center rounded-full border border-white/15 text-white/80 hover:text-[#E4F56B]"
            >
              <Phone className="size-4" />
            </a>
          </div>
          <p className="mt-4 text-[12px] leading-relaxed text-white/45">
            {SITE_META.contacts.telegramHandle}
            <br />
            {SITE_META.contacts.phoneByDisplay} · {SITE_META.contacts.phoneRuDisplay}
          </p>
        </section>
      </main>
    </div>
  );
}
