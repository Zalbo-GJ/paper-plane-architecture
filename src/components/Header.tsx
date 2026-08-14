"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Container from "./Container";
import BrandMark from "./illustrations/BrandMark";

const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/who-we-serve", label: "Who We Serve" },
  { href: "/how-we-help", label: "How We Help" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header({ solid = false }: { solid?: boolean }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 w-full ${
          solid
            ? "border-b border-line bg-paper/95 text-ink backdrop-blur-md"
            : "text-white mix-blend-difference"
        }`}
      >
        <Container className="flex min-h-[92px] items-center justify-between">
          <Link
            href="/"
            aria-label="Paper Plane Architecture home"
            className="flex items-center gap-[14px] font-bold tracking-[-0.02em]"
          >
            <span aria-hidden="true" className="inline-block h-[38px] w-[89px]" />
            <span>Paper Plane</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="flex gap-[30px] text-[0.78rem] font-bold uppercase tracking-[0.12em] max900:hidden"
          >
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="relative hidden h-6 w-7 shrink-0 border-0 bg-transparent p-0 max900:block"
          >
            <span
              aria-hidden="true"
              className={`absolute left-0 block h-[2px] w-full bg-current transition-all duration-300 ${
                open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1/2 block h-[2px] w-full -translate-y-1/2 bg-current transition-opacity duration-300 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute left-0 block h-[2px] w-full bg-current transition-all duration-300 ${
                open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
              }`}
            />
          </button>
        </Container>
      </header>

      {/* Rendered outside the blended header so the mark never inverts. */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex min-h-[92px] w-full items-center">
        <Container className="flex items-center">
          <Link
            href="/"
            aria-label="Paper Plane Architecture home"
            className="pointer-events-auto flex items-center gap-[14px] font-bold tracking-[-0.02em]"
          >
            <BrandMark heightClass="h-[38px]" />
            <span aria-hidden="true" className="invisible">
              Paper Plane
            </span>
          </Link>
        </Container>
      </div>

      {/* Mobile menu overlay */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[35] flex flex-col items-center justify-center gap-10 bg-ink/90 backdrop-blur-sm text-white transition-opacity duration-300 max900:flex ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col items-center gap-9 text-[1.4rem] font-bold uppercase tracking-[0.12em]"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
