"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PhoneIcon, TelegramIcon } from "@/components/contact-icons";
import { ContactSection } from "@/components/contact-section";
import { ProcessScene } from "@/components/process-scene";
import { scrollToId, SmoothScroll } from "@/components/smooth-scroll";
import { Starfield } from "@/components/starfield";
import {
  CONFIDENTIALITY_PILLARS,
  DIRECTIONS,
  FORMATS,
  RESULTS,
  ROLE_BOUNDARIES,
  SHAKE,
  SITE_META,
  telegramWithText,
  type FormatId,
} from "@/lib/content";
import type {
  InquiryDirectionValue,
  InquiryFormatValue,
} from "@/lib/inquiry";

const card =
  "rounded-[28px] border border-white/12 bg-black/75 p-5 text-white shadow-[0_16px_50px_rgba(0,0,0,0.28)] backdrop-blur-md md:p-6";

function SectionBreak() {
  return (
    <div className="section-break" data-rise aria-hidden="true">
      <span className="brass-rule" />
      <span className="mark-dot" />
    </div>
  );
}

export function ProfilePage() {
  const [direction, setDirection] = useState<InquiryDirectionValue>("business");
  const [format, setFormat] = useState<InquiryFormatValue>("diagnostic");
  const [openDirection, setOpenDirection] = useState(DIRECTIONS[0].id);

  const stackRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = stackRef.current;
    if (!root) return;

    const pending = Array.from(root.querySelectorAll<HTMLElement>("[data-rise]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let stopReveal = () => {};
    if (reduce) {
      pending.forEach((node) => node.classList.add("is-in"));
    } else {
      const scan = () => {
        frame = 0;
        const limit = window.innerHeight * 0.9;
        for (let index = pending.length - 1; index >= 0; index -= 1) {
          const node = pending[index];
          if (node.getBoundingClientRect().top < limit) {
            node.classList.add("is-in");
            pending.splice(index, 1);
          }
        }
        if (pending.length === 0) stopReveal();
      };
      const schedule = () => {
        if (frame) return;
        frame = window.requestAnimationFrame(scan);
      };
      const seen = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            const index = pending.indexOf(entry.target as HTMLElement);
            if (index >= 0) pending.splice(index, 1);
            seen.unobserve(entry.target);
            if (pending.length === 0) stopReveal();
          });
        },
        { threshold: 0.01 },
      );
      pending.forEach((node) => seen.observe(node));
      stopReveal = () => {
        seen.disconnect();
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        window.__akashiLenis?.off("scroll", schedule);
        if (frame) window.cancelAnimationFrame(frame);
      };
      scan();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      window.__akashiLenis?.on("scroll", schedule);
    }

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onMove = (event: PointerEvent) => {
      const card = (event.target as HTMLElement | null)?.closest<HTMLElement>(".cursor-brass");
      if (!card || !root.contains(card)) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    if (fine) root.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      stopReveal();
      if (fine) root.removeEventListener("pointermove", onMove);
    };
  }, []);

  const chooseFormat = (id: FormatId) => {
    setFormat(id);
    if (id === "partnership") setDirection("partnership");
    scrollToId("contact");
  };

  return (
    <div className="relative min-h-screen bg-[#070707] text-white">
      <SmoothScroll />
        <div className="pointer-events-none fixed inset-0">
        <div className="absolute inset-0 origin-center">
          <Image
            src="/images/portrait.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[center_18%] opacity-35 lg:opacity-[0.16]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/72 to-black lg:from-black/70 lg:via-black/88 lg:to-black" />
        </div>
        <Starfield />
      </div>

      <main
        id="top"
        ref={stackRef}
        className="relative mx-auto flex w-full max-w-[1400px] flex-col gap-4 px-4 py-6 md:gap-10 md:px-8 md:py-8 lg:gap-20 lg:px-10"
      >
        <div className="flex flex-col gap-4 md:grid md:min-h-[calc(100svh-4rem)] md:grid-cols-2 md:items-stretch md:gap-8 lg:gap-12">
        <section
          className={`${card} flex items-center gap-4 md:col-start-2 md:row-start-1 md:flex-col md:items-start md:justify-end md:gap-6 md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none`}
        >
          <Image
            src="/images/portrait.webp"
            alt="Андрей Акаши"
            width={84}
            height={84}
            className="size-[72px] shrink-0 rounded-full object-cover object-[center_18%] md:hidden"
          />
          <div className="min-w-0">
            <h1 className="font-serif text-[1.65rem] leading-none font-medium tracking-[-0.03em] md:text-5xl md:leading-[0.95] lg:text-6xl xl:text-7xl">
              {SITE_META.brandName}
            </h1>
            <p className="mt-2 text-sm leading-snug text-muted-foreground md:mt-5 md:max-w-xl md:text-base">
              {SITE_META.roles.join(" · ")}
            </p>
            <p className="mt-8 hidden max-w-xl font-serif text-2xl leading-snug font-medium tracking-[-0.03em] md:block lg:text-[2rem]">
              {SITE_META.tagline}
            </p>
          </div>
        </section>

        <section
          className="relative overflow-hidden rounded-[28px] border border-white/10 bg-black/30 shadow-[0_16px_50px_rgba(0,0,0,0.28)] md:col-start-1 md:row-start-1 md:row-span-2 md:h-full md:min-h-[520px] lg:min-h-[640px]"
        >
          <div className="relative h-[58svh] min-h-[280px] md:absolute md:inset-0 md:h-full md:min-h-0">
            <Image
              src="/images/portrait.webp"
              alt="Портрет Андрея Акаши"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[center_16%]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-5 pt-24 md:hidden">
              <p className="font-serif text-[1.35rem] leading-snug font-medium tracking-[-0.03em]">
                {SITE_META.tagline}
              </p>
              <a
                href={telegramWithText()}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex h-11 cursor-pointer items-center rounded-full bg-[#D7BC8A] px-5 text-sm font-medium text-[#141414] transition-colors duration-200 hover:bg-[#E6D0A4]"
              >
                Напишите лично
              </a>
            </div>
          </div>
        </section>

        <section
          id="approach"
          className={`${card} md:col-start-2 md:row-start-2 md:self-start md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none`}
        >
          <p className="text-sm text-muted-foreground">Деятельность</p>
          <p className="mt-3 text-base leading-relaxed text-foreground md:text-lg">
            {SITE_META.heroSubtitle}
          </p>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {SITE_META.keyPrinciple}
          </p>
          <a
            href={telegramWithText()}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex h-11 cursor-pointer items-center rounded-full bg-[#D7BC8A] px-5 text-sm font-medium text-[#141414] transition-colors duration-200 hover:bg-[#E6D0A4]"
          >
            Напишите лично
          </a>
        </section>
        </div>

        <SectionBreak />

        <section data-rise className={card}>
          <p className="text-sm text-[#D7BC8A]">В какой роли я вхожу</p>
          <ul className="mt-4 space-y-3">
            {ROLE_BOUNDARIES.inScope.map((item) => (
              <li key={item} className="text-sm leading-relaxed text-foreground/90">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">Чем я не занимаюсь</p>
          <ul className="mt-3 space-y-3">
            {ROLE_BOUNDARIES.outOfScope.map((item) => (
              <li key={item} className="text-sm leading-relaxed text-muted-foreground">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <SectionBreak />

        <section
          id="shake"
          data-rise
          className="cursor-brass rounded-[28px] border border-[#D7BC8A]/45 bg-black/80 p-5 shadow-[0_16px_50px_rgba(0,0,0,0.28)] md:p-10"
        >
          <p className="text-sm text-[#D7BC8A]">{SHAKE.kicker}</p>
          <h2 className="mt-3 max-w-4xl font-serif text-[1.7rem] leading-[1.12] font-medium tracking-[-0.03em] md:text-5xl md:leading-[1.05]">
            {SHAKE.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/90 md:text-lg">
            {SHAKE.body}
          </p>
          <p className="mt-4 text-sm leading-snug">
            <span className="font-medium text-[#D7BC8A]">{SHAKE.price}</span>
            <span className="text-muted-foreground"> · {SHAKE.priceDetail}</span>
          </p>
          <button
            type="button"
            onClick={() => chooseFormat("shake")}
            className="mt-6 inline-flex h-11 cursor-pointer items-center rounded-full bg-[#D7BC8A] px-5 text-sm font-medium text-[#141414] transition-colors duration-200 hover:bg-[#E6D0A4]"
          >
            {SHAKE.cta}
          </button>
        </section>

        <SectionBreak />

        <section
          id="directions"
          data-rise
          className={`${card} lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none`}
        >
          <p className="text-sm text-muted-foreground">
            Одна оптика — три масштаба
          </p>
          <div className="mt-4 flex flex-col gap-2 lg:mt-8 lg:grid lg:grid-cols-3 lg:gap-4">
            {DIRECTIONS.map((dir) => {
              const open = openDirection === dir.id;
              return (
                <div
                  key={dir.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] lg:flex lg:flex-col lg:rounded-[28px] lg:bg-black/75 lg:p-6 lg:backdrop-blur-md"
                >
                  <button
                    type="button"
                    onClick={() => setOpenDirection(dir.id)}
                    className="flex min-h-11 w-full min-w-0 cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left lg:pointer-events-none lg:px-0 lg:py-0"
                  >
                    <span className="min-w-0 text-sm font-medium break-words lg:font-serif lg:text-2xl lg:leading-tight lg:tracking-[-0.03em]">
                      <span className="mr-2 hidden text-sm text-[#D7BC8A] lg:inline">{dir.index}</span>
                      {dir.shortTitle}
                    </span>
                    <span className="text-muted-foreground lg:hidden">{open ? "–" : "+"}</span>
                  </button>
                  <div className={`px-4 pb-4 lg:mt-4 lg:px-0 lg:pb-0 ${open ? "block" : "hidden"} lg:block`}>
                    <p className="text-base leading-relaxed text-foreground/90">{dir.subtitle}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{dir.audience}</p>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground">{dir.lead}</p>
                    <ul className="mt-3 space-y-2">
                      {dir.services.map((service) => (
                        <li key={service.title} className="text-sm leading-relaxed text-muted-foreground">
                          <span className="text-foreground">{service.title}.</span> {service.description}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <SectionBreak />

        <ProcessScene />

        <SectionBreak />

        <section
          id="formats"
          data-rise
          className={`${card} lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none`}
        >
          <p className="text-sm text-muted-foreground">Форматы</p>
          <div className="mt-4 flex flex-col gap-2 lg:mt-8 lg:grid lg:grid-cols-2 lg:gap-4">
            {FORMATS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => chooseFormat(item.id)}
                className="cursor-brass cursor-pointer rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-left lg:rounded-[28px] lg:bg-black/75 lg:p-6 lg:backdrop-blur-md"
              >
                <span className="block text-sm font-medium lg:font-serif lg:text-2xl lg:tracking-[-0.03em]">
                  {item.index ? (
                    <span className="mr-2 hidden text-sm text-[#D7BC8A] lg:inline">{item.index}</span>
                  ) : null}
                  {item.title}
                </span>
                {item.id === "shake" ? null : (
                  <span className="mt-1 block text-sm text-muted-foreground lg:mt-3">
                    {item.category}
                    {item.prices ? "" : (
                      <>
                        {" · "}
                        <span className="font-medium text-[#D7BC8A]">{item.duration}</span>
                      </>
                    )}
                  </span>
                )}
                {item.prices ? (
                  <span className="mt-2 block space-y-1">
                    {item.prices.map((price) => (
                      <span key={price.amount} className="block text-sm leading-snug">
                        <span className="font-medium text-[#D7BC8A]">{price.amount}</span>
                        {price.detail ? (
                          <span className="text-muted-foreground"> · {price.detail}</span>
                        ) : null}
                      </span>
                    ))}
                  </span>
                ) : null}
                {item.id === "shake" ? null : (
                  <span className="mt-3 block text-base leading-relaxed text-foreground/90">
                    {item.essence}
                  </span>
                )}
                {item.audience ? (
                  <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                    {item.audience}
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        </section>

        <SectionBreak />

        <section
          id="results"
          data-rise
          className={`${card} lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none`}
        >
          <p className="text-sm text-muted-foreground">04 / Результаты работы</p>
          <h2 className="mt-4 max-w-3xl font-serif text-3xl leading-[1.08] font-medium tracking-[-0.03em] lg:text-5xl lg:leading-[1.05]">
            Что меняется после калибровки
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Итог моей работы — не вдохновляющий разговор, который забывается через
            два дня, а устойчивая архитектура решений, экономящая месяцы сил, времени
            и ресурсов.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-3 lg:mt-8 lg:grid-cols-2 lg:gap-4">
            {RESULTS.map((item) => (
              <article
                key={item.index}
                className="rounded-[28px] border border-white/12 bg-black/75 p-5 backdrop-blur-md lg:p-6"
              >
                <span className="text-sm text-[#D7BC8A]">{item.index}</span>
                <h3 className="mt-4 font-serif text-xl font-medium tracking-[-0.02em] lg:mt-6 lg:text-2xl">{item.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <SectionBreak />

        <section
          id="confidentiality"
          data-rise
          className={`${card} lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none`}
        >
          <p className="text-sm text-muted-foreground">Закрытый контур</p>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
            Имена, архитектура компаний и личные переходы не публикуются. По запросу
            работа фиксируется соглашением о неразглашении.
          </p>
          <ul className="mt-4 space-y-3 lg:mt-8 lg:grid lg:grid-cols-3 lg:gap-4 lg:space-y-0">
            {CONFIDENTIALITY_PILLARS.map((pillar) => (
              <li
                key={pillar.index}
                className="lg:rounded-[28px] lg:border lg:border-white/12 lg:bg-black/75 lg:p-6 lg:backdrop-blur-md"
              >
                <p className="text-sm font-medium lg:font-serif lg:text-2xl lg:tracking-[-0.03em]">
                  <span className="mr-2 hidden text-sm text-[#D7BC8A] lg:inline">{pillar.index}</span>
                  {pillar.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground lg:mt-4">
                  {pillar.description}
                </p>
              </li>
            ))}
          </ul>
          <a
            href="/privacy"
            className="mt-6 inline-flex text-sm text-[#D7BC8A] underline decoration-[#D7BC8A]/40 underline-offset-4"
          >
            Политика конфиденциальности
          </a>
        </section>

        <section data-rise className={`${card} flex items-center justify-between gap-3 md:hidden`}>
          <div>
            <p className="font-serif text-2xl leading-tight font-medium tracking-[-0.03em]">
              Напишите лично
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Telegram и два телефона</p>
          </div>
          <a
            href={telegramWithText()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 cursor-pointer items-center rounded-full bg-[#D7BC8A] px-4 text-sm font-medium text-[#141414] transition-colors duration-200 hover:bg-[#E6D0A4]"
          >
            Открыть
          </a>
        </section>

        <div data-rise>
        <ContactSection
          embedded
          direction={direction}
          format={format}
          onDirectionChange={setDirection}
          onFormatChange={setFormat}
        />
        </div>

        <section data-rise className={`${card} text-center md:hidden`}>
          <p className="font-serif text-3xl font-medium tracking-[-0.03em]">Связаться</p>
          <div className="mt-4 flex items-center justify-center gap-3">
            <a
              href={telegramWithText()}
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/15 text-foreground/80 transition-colors duration-200 hover:text-[#D7BC8A]"
            >
              <TelegramIcon className="size-5" />
            </a>
            <a
              href={SITE_META.contacts.phoneByHref}
              aria-label="Телефон в Беларуси"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/15 text-foreground/80 transition-colors duration-200 hover:text-[#D7BC8A]"
            >
              <PhoneIcon className="size-[18px]" />
            </a>
            <a
              href={SITE_META.contacts.phoneRuHref}
              aria-label="Телефон в России"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/15 text-foreground/80 transition-colors duration-200 hover:text-[#D7BC8A]"
            >
              <PhoneIcon className="size-[18px]" />
            </a>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {SITE_META.contacts.telegramHandle}
            <br />
            {SITE_META.contacts.phoneByDisplay} · {SITE_META.contacts.phoneRuDisplay}
          </p>
        </section>
      </main>
    </div>
  );
}
