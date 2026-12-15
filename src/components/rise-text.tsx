"use client";

import { useEffect, useRef, useState, type ElementType } from "react";
import { cn } from "cn";

interface RiseTextProps {
  text?: string;
  lines?: string[];
  as?: ElementType;
  className?: string;
  immediate?: boolean;
  delayMs?: number;
}

export function RiseText({
  text,
  lines,
  as: Tag = "h2",
  className,
  immediate = false,
  delayMs = 0,
}: RiseTextProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const chunks = lines ?? (text ? [text] : []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    if (immediate) {
      const frame = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(frame);
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  const prepared = chunks.map((line) => line.split(/\s+/).filter(Boolean));

  return (
    <Tag ref={ref} className={className}>
      {prepared.map((words, lineIndex) => {
        const start = prepared
          .slice(0, lineIndex)
          .reduce((count, line) => count + line.length, 0);

        return (
          <span
            key={chunks[lineIndex]}
            className={prepared.length > 1 ? "block" : undefined}
          >
            {words.map((word, offset) => {
              const index = start + offset;
              return (
                <span key={`${index}-${word}`} className="rise-word">
                  <span
                    className={cn("rise-word__inner", shown && "is-in")}
                    style={{ transitionDelay: `${delayMs + index * 50}ms` }}
                  >
                    {word}
                  </span>
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
