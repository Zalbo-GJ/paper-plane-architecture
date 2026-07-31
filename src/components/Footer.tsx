import Link from "next/link";
import Container from "./Container";
import BrandMark from "./illustrations/BrandMark";

export default function Footer() {
  return (
    <footer className="bg-ink pb-[30px] pt-[54px] text-white">
      <Container>
        <div className="grid grid-cols-[1.5fr_repeat(3,1fr)] gap-10 max900:grid-cols-1">
          <div>
            <Link
              href="#"
              className="flex items-center gap-[14px] font-bold tracking-[-0.02em]"
            >
              <BrandMark />
              <span>Paper Plane Architecture</span>
            </Link>
          </div>

          <div>
            <h4 className="mb-4 text-[0.72rem] uppercase tracking-[0.14em] text-white/55">
              Studio
            </h4>
            <p className="mb-[9px] text-[0.92rem]">New York</p>
            <p className="mb-[9px] text-[0.92rem]">Architecture · Planning · Interiors</p>
          </div>

          <div>
            <h4 className="mb-4 text-[0.72rem] uppercase tracking-[0.14em] text-white/55">
              Contact
            </h4>
            <p className="mb-[9px] text-[0.92rem]">
              <Link href="mailto:info@paperplanearch.com">info@paperplanearch.com</Link>
            </p>
            <p className="mb-[9px] text-[0.92rem]">
              <Link href="tel:+10000000000">+1 000 000 0000</Link>
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-[0.72rem] uppercase tracking-[0.14em] text-white/55">
              Explore
            </h4>
            <p className="mb-[9px] text-[0.92rem]">
              <Link href="#work">Work That Matters</Link>
            </p>
            <p className="mb-[9px] text-[0.92rem]">
              <Link href="#how-we-help">How We Help</Link>
            </p>
            <p className="mb-[9px] text-[0.92rem]">
              <Link href="#why">Why We Exist</Link>
            </p>
          </div>
        </div>

        <div className="mt-[54px] border-t border-white/[0.17] pt-5 text-[0.78rem] text-white/48">
          © 2026 Paper Plane Architecture, PLLC. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
