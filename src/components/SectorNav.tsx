"use client";

import { useEffect, useState } from "react";
import Container from "./Container";

const sectors = [
  { id: "k12", label: "K–12 Education" },
  { id: "higher-ed", label: "Higher Education" },
  { id: "religious", label: "Religious" },
  { id: "commercial", label: "Commercial" },
  { id: "healthcare", label: "Healthcare" },
  { id: "public-sector", label: "Public Sector" },
];

export default function SectorNav() {
  const [active, setActive] = useState(sectors[0].id);

  useEffect(() => {
    const sections = sectors
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sticky top-0 z-30 border-y border-line bg-paper/90 backdrop-blur-md">
      <Container className="flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {sectors.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={`whitespace-nowrap border-b-2 px-5 pb-[17px] pt-5 text-[0.74rem] font-bold uppercase tracking-[0.14em] transition-colors duration-300 ${
              active === s.id
                ? "border-accent text-accent"
                : "border-transparent text-muted hover:border-accent hover:text-accent"
            }`}
          >
            {s.label}
          </a>
        ))}
      </Container>
    </div>
  );
}
