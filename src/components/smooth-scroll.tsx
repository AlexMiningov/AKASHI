"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const HEADER_OFFSET = -96;

export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && window.__akashiLenis) {
    window.__akashiLenis.scrollTo(target, {
      offset: HEADER_OFFSET,
      duration: 0.85,
    });
    return;
  }

  target.scrollIntoView({
    behavior: reduce ? "auto" : "smooth",
    block: "start",
  });
}

export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: true,
      allowNestedScroll: true,
      anchors: { offset: HEADER_OFFSET, duration: 0.85 },
    });

    window.__akashiLenis = lenis;

    return () => {
      if (window.__akashiLenis === lenis) {
        delete window.__akashiLenis;
      }
      lenis.destroy();
    };
  }, []);

  return null;
}
