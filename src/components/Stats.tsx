"use client";

import { useEffect, useRef } from "react";
import Container from "./Container";

const stats = [
  { eyebrow: "Principal", value: "17+", label: "Years of Professional Experience" },
  { eyebrow: "Licensed", value: "10+", label: "States" },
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

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll<HTMLElement>(".reveal");
    if (!els || els.length === 0) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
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
              className={`mt-auto block leading-[0.9] tracking-[-0.04em] ${
                stat.word
                  ? "text-[clamp(1.7rem,2.4vw,2.4rem)] font-medium"
                  : "text-[clamp(2.1rem,3vw,3rem)] font-semibold"
              }`}
            >
              {stat.value}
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
