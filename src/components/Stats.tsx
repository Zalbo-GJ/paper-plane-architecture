"use client";

import { useEffect, useRef } from "react";
import Container from "./Container";

type Stat = {
  eyebrow: string;
  value: string;
  label: string;
  word?: boolean;
  countTo?: number;
  suffix?: string;
};

const stats: Stat[] = [
  {
    eyebrow: "Principal",
    value: "17+",
    label: "Years of Professional Experience",
    countTo: 17,
    suffix: "+",
  },
  {
    eyebrow: "Licensed",
    value: "10+",
    label: "States",
    countTo: 10,
    suffix: "+",
  },
  {
    eyebrow: "Institutional",
    value: "K–12",
    label: "Higher Education • Public Sector",
    word: true,
  },
  {
    eyebrow: "Principal-Led",
    value: "Every Project",
    label: "From First Meeting to Final Completion",
    word: true,
  },
];

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const valueRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll<HTMLElement>(".reveal");
    if (!els || els.length === 0) return;

    const animateCount = (el: HTMLElement, target: number, suffix: string) => {
      const duration = 1100;
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const value = Math.round(easeOutCubic(progress) * target);
        el.textContent = `${value}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const reveal = (el: HTMLElement) => {
      el.classList.add("in");
      const index = Number(el.dataset.index);
      const stat = stats[index];
      if (stat?.countTo != null) {
        const valueEl = valueRefs.current[index];
        if (valueEl) animateCount(valueEl, stat.countTo, stat.suffix ?? "");
      }
    };

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      els.forEach((el) => {
        el.classList.add("in");
        const index = Number(el.dataset.index);
        const stat = stats[index];
        if (stat?.countTo != null) {
          const valueEl = valueRefs.current[index];
          if (valueEl) valueEl.textContent = `${stat.countTo}${stat.suffix ?? ""}`;
        }
      });
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="impact"
      aria-label="Firm statistics"
      className="border-b border-line"
    >
      <Container className="grid grid-cols-4 max900:grid-cols-2 max560:grid-cols-1">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            data-index={i}
            className={`reveal flex min-h-[230px] flex-col border-r border-line px-10 pb-12 pt-14 max900:min-h-0 max900:px-7 max900:py-10 max560:min-h-0 max560:border-r-0 max560:border-t max560:px-7 max560:py-10 ${
              i === 0 ? "pl-0 max900:pl-7 max560:pl-7" : ""
            } ${i === stats.length - 1 ? "border-r-0" : ""} ${
              i === 1 ? "max900:border-r-0" : ""
            } ${i === 0 ? "max560:border-t-0" : ""}`}
          >
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-muted">
              {stat.eyebrow}
            </span>
            <strong
              ref={(el) => {
                valueRefs.current[i] = el;
              }}
              className={`mt-auto block leading-[0.9] tracking-[-0.04em] ${
                stat.word
                  ? "text-[clamp(1.7rem,2.4vw,2.4rem)] font-medium"
                  : "text-[clamp(2.1rem,3vw,3rem)] font-semibold"
              }`}
            >
              {stat.countTo != null ? `0${stat.suffix ?? ""}` : stat.value}
            </strong>
            <span className="mt-4 block text-[0.82rem] leading-[1.5] text-muted">
              {stat.label}
            </span>
          </div>
        ))}
      </Container>
    </section>
  );
}
