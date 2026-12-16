"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { PROCESS_STEPS } from "@/lib/content";

export function ProcessScene() {
  const trackRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<Array<HTMLLIElement | null>>([]);
  const marksRef = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const paint = () => {
      const track = trackRef.current;
      if (!track) return;
      const total = track.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-track.getBoundingClientRect().top, 0), Math.max(total, 1));
      const progress = total > 0 ? scrolled / total : 0;
      const place = progress * (PROCESS_STEPS.length - 1);

      stepsRef.current.forEach((node, index) => {
        if (!node) return;
        const local = place - index;
        let opacity = 0;
        if (local >= -0.18 && local <= 0.82) {
          if (local < 0) opacity = (local + 0.18) / 0.18;
          else if (local < 0.64) opacity = 1;
          else opacity = 1 - (local - 0.64) / 0.18;
        }
        const shown = opacity < 0.04 ? 0 : opacity;
        node.style.opacity = shown.toFixed(3);
        node.style.visibility = shown === 0 ? "hidden" : "visible";
        node.style.transform = `translate3d(0, ${((1 - shown) * 14).toFixed(1)}px, 0)`;
        node.setAttribute("aria-hidden", shown < 0.5 ? "true" : "false");
      });

      marksRef.current.forEach((node, index) => {
        if (!node) return;
        const local = place - index;
        const on = local >= -0.18 && local < 0.82;
        node.style.backgroundColor = on ? "#D7BC8A" : "rgba(255,255,255,0.28)";
      });

      if (glowRef.current) {
        glowRef.current.style.opacity = (0.16 + progress * 0.5).toFixed(3);
      }
    };

    paint();
    const lenis = window.__akashiLenis;
    if (lenis) {
      lenis.on("scroll", paint);
      return () => lenis.off("scroll", paint);
    }
    window.addEventListener("scroll", paint, { passive: true });
    window.addEventListener("resize", paint);
    return () => {
      window.removeEventListener("scroll", paint);
      window.removeEventListener("resize", paint);
    };
  }, []);

  return (
    <section
      id="process"
      ref={trackRef}
      aria-label="Как я работаю"
      className="relative left-1/2 h-[320svh] w-screen shrink-0 -translate-x-1/2 motion-reduce:h-auto"
    >
      <div className="sticky top-0 grid h-svh grid-rows-[minmax(0,1.2fr)_minmax(0,0.8fr)] overflow-hidden motion-reduce:static motion-reduce:h-auto motion-reduce:grid-rows-none md:grid-cols-2 md:grid-rows-1">
        <div className="relative min-h-[42svh] md:min-h-0">
          <Image
            src="/images/portrait.webp"
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-[center_18%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/25 md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-black" />
        </div>

        <div className="relative flex min-h-0 flex-col justify-end bg-black px-5 pb-8 md:justify-center md:px-14 md:pb-0 lg:px-20">
          <div
            ref={glowRef}
            className="pointer-events-none absolute inset-0 opacity-20 motion-reduce:opacity-30"
            style={{
              background:
                "radial-gradient(ellipse at 30% 55%, rgba(215, 188, 138, 0.55), transparent 62%)",
            }}
          />
          <div className="relative">
            <p className="text-sm text-white/70">Как я работаю</p>
            <div className="mt-4 flex gap-2 motion-reduce:hidden" aria-hidden="true">
              {PROCESS_STEPS.map((step, index) => (
                <span
                  key={step.index}
                  ref={(node) => {
                    marksRef.current[index] = node;
                  }}
                  className={
                    index === 0
                      ? "h-0.5 w-8 rounded-full bg-[#D7BC8A]"
                      : "h-0.5 w-8 rounded-full bg-white/25"
                  }
                />
              ))}
            </div>
            <ol className="relative mt-5 min-h-[220px] md:mt-8 md:min-h-[280px] motion-reduce:min-h-0 motion-reduce:space-y-8">
              {PROCESS_STEPS.map((step, index) => (
                <li
                  key={step.index}
                  ref={(node) => {
                    stepsRef.current[index] = node;
                  }}
                  aria-hidden={index === 0 ? undefined : true}
                  className={
                    index === 0
                      ? "absolute inset-x-0 top-0 motion-reduce:static motion-reduce:opacity-100"
                      : "absolute inset-x-0 top-0 opacity-0 motion-reduce:static motion-reduce:opacity-100"
                  }
                >
                  <p className="font-serif text-[2rem] leading-[0.95] font-medium tracking-[-0.04em] text-white md:text-5xl lg:text-6xl">
                    <span className="mr-3 text-[#D7BC8A]">{step.index}</span>
                    {step.title}
                  </p>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
