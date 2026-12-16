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
        const leave = Math.min(1, Math.max(0, -rect.top / 180));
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
          className="object-cover object-[center_18%] opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/72 to-black" />
      </div>

      <main
        ref={stackRef}
        className="relative mx-auto flex w-full max-w-[460px] flex-col gap-3 px-4 py-6 sm:py-10"
      >
        <section data-settle className={`${card} flex items-center gap-4`}>
          <Image
            src="/images/portrait.webp"
            alt="Андрей Акаши"
            width={84}
            height={84}
            className="size-[72px] shrink-0 rounded-full object-cover object-[center_18%]"
          />
          <div className="min-w-0">
            <h1 className="font-serif text-[1.65rem] leading-none font-medium tracking-[-0.03em]">
              {SITE_META.brandName}
            </h1>
            <p className="mt-2 text-[12px] leading-snug text-white/55">
              {SITE_META.roles.join(" · ")}
            </p>
          </div>
        </section>

        <section
          data-settle
          className="overflow-hidden rounded-[28px] border border-white/10 bg-black/30 shadow-[0_16px_50px_rgba(0,0,0,0.28)]"
        >
          <div className="relative aspect-[4/5]">
            <Image
              src="/images/portrait.webp"
              alt="Портрет Андрея Акаши"
              fill
              sizes="460px"
              className="object-cover object-[center_16%]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/55 to-transparent p-5 pt-24">
              <p className="font-serif text-[1.35rem] leading-snug font-medium tracking-[-0.03em]">
                {SITE_META.tagline}
              </p>
            </div>
          </div>
        </section>

        <section id="approach" data-settle className={card}>
          <p className="text-[11px] tracking-[0.16em] text-white/40 uppercase">Деятельность</p>
          <p className="mt-3 text-[15px] leading-[1.65] text-white/85">{SITE_META.heroSubtitle}</p>
          <p className="mt-3 text-sm leading-[1.7] text-white/55">{SITE_META.keyPrinciple}</p>
        </section>

        <section id="directions" data-settle className={card}>
          <p className="text-[11px] tracking-[0.16em] text-white/40 uppercase">
            Одна оптика — три масштаба
          </p>
          <div className="mt-4 flex flex-col gap-2">
            {DIRECTIONS.map((dir) => {
              const open = openDirection === dir.id;
              return (
                <div key={dir.id} className="rounded-2xl border border-white/10 bg-white/[0.03]">
                  <button
                    type="button"
                    onClick={() => setOpenDirection(dir.id)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
                  >
                    <span className="text-sm font-medium">{dir.shortTitle}</span>
                    <span className="text-white/40">{open ? "–" : "+"}</span>
                  </button>
                  {open ? (
                    <div className="px-4 pb-4">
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
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>

        <section data-settle className={card}>
          <p className="text-[11px] tracking-[0.16em] text-white/40 uppercase">Как мы работаем</p>
          <ol className="mt-4 space-y-4">
            {PROCESS_STEPS.map((step) => (
              <li key={step.index}>
                <p className="text-sm font-medium">
                  <span className="mr-2 text-[#E4F56B]">{step.index}</span>
                  {step.title}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-white/55">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="formats" data-settle className={card}>
          <p className="text-[11px] tracking-[0.16em] text-white/40 uppercase">Форматы</p>
          <div className="mt-4 flex flex-col gap-2">
            {FORMATS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => chooseFormat(item.id)}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-left transition-colors hover:border-[#E4F56B]/50"
              >
                <span className="block text-sm font-medium">{item.title}</span>
                <span className="mt-1 block text-[12px] text-white/45">
                  {item.category} · {item.duration}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section id="confidentiality" data-settle className={card}>
          <p className="text-[11px] tracking-[0.16em] text-white/40 uppercase">Закрытый контур</p>
          <p className="mt-3 text-sm leading-relaxed text-white/60">
            Имена, архитектура компаний и личные переходы не публикуются. По запросу
            работа фиксируется соглашением о неразглашении.
          </p>
          <ul className="mt-4 space-y-3">
            {CONFIDENTIALITY_PILLARS.map((pillar) => (
              <li key={pillar.index}>
                <p className="text-sm font-medium">{pillar.title}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-white/50">{pillar.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section data-settle className={`${card} flex items-center justify-between gap-3`}>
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

        <section data-settle className={`${card} text-center`}>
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
