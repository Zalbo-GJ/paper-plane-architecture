import Link from "next/link";
import Container from "./Container";
import BrandMark from "./illustrations/BrandMark";

export default function Footer() {
  return (
    <footer className="border-t-2 border-accent bg-ink pb-[30px] pt-[54px] text-white">
      <Container>
        <div className="grid grid-cols-[1.3fr_1fr_1fr_1fr_1fr] gap-x-10 gap-y-12 max900:grid-cols-2 max560:grid-cols-1">
          <div>
            <Link
              href="#"
              className="flex flex-col items-start gap-[10px] font-bold tracking-[-0.02em]"
            >
              <BrandMark />
              <span>Paper Plane Architecture, PLLC</span>
            </Link>
            <p className="mt-[14px] text-[0.92rem]">
              Architecture · Planning · Execution
            </p>
            <p className="mt-[9px] text-[0.92rem] text-white/55">
              Founded 2018
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-accent">
              New York
            </h4>
            <div className="min-h-[70px]">
              <p className="mb-[2px] text-[0.92rem]">1270 Avenue of the Americas</p>
              <p className="mb-[2px] text-[0.92rem] text-white/60">7th Floor</p>
              <p className="text-[0.92rem] text-white/60">New York, NY 10020</p>
            </div>
            <Link
              href="https://www.google.com/maps/search/?api=1&query=1270+Avenue+of+the+Americas+7th+Floor+New+York+NY+10020"
              className="mt-[14px] inline-block text-[0.72rem] uppercase tracking-[0.1em] text-white underline decoration-accent underline-offset-4"
            >
              View Map
            </Link>
          </div>

          <div>
            <h4 className="mb-4 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-accent">
              Brooklyn
            </h4>
            <div className="min-h-[70px]">
              <p className="mb-[2px] text-[0.92rem]">533 86th Street</p>
              <p className="text-[0.92rem] text-white/60">Brooklyn, NY 11209</p>
            </div>
            <Link
              href="https://www.google.com/maps/search/?api=1&query=533+86th+Street+Brooklyn+NY+11209"
              className="mt-[14px] inline-block text-[0.72rem] uppercase tracking-[0.1em] text-white underline decoration-accent underline-offset-4"
            >
              View Map
            </Link>
          </div>

          <div>
            <h4 className="mb-4 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-accent">
              Contact
            </h4>
            <p className="mb-[9px] text-[0.92rem]">
              <Link href="mailto:Info@PaperPlaneArchitecture.com">
                Info@PaperPlaneArchitecture.com
              </Link>
            </p>
            <p className="mb-[9px] text-[0.92rem]">
              <Link href="tel:+13476520117">347-652-0117</Link>
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-accent">
              Explore
            </h4>
            <p className="mb-[9px] text-[0.92rem]">
              <Link href="#work">Work</Link>
            </p>
            <p className="mb-[9px] text-[0.92rem]">
              <Link href="#sectors">Who We Serve</Link>
            </p>
            <p className="mb-[9px] text-[0.92rem]">
              <Link href="#how-we-help">How We Help</Link>
            </p>
            <p className="mb-[9px] text-[0.92rem]">
              <Link href="#about">About</Link>
            </p>
            <p className="mb-[9px] text-[0.92rem]">
              <Link href="/contact">Contact</Link>
            </p>
          </div>
        </div>

        <div className="mt-[54px] flex items-center justify-between border-t border-white/[0.17] pt-5 text-[0.78rem] text-white/48">
          <span>© 2026 Paper Plane Architecture, PLLC</span>
          <span>All Rights Reserved</span>
        </div>
      </Container>
    </footer>
  );
}
