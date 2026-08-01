import Link from "next/link";
import Container from "./Container";
import BrandMark from "./illustrations/BrandMark";

export default function Footer() {
  return (
    <footer className="bg-ink pb-[30px] pt-[54px] text-white">
      <Container>
        <div className="grid grid-cols-[1.1fr_1.3fr_1fr_1fr_1fr_1fr] gap-10 max900:grid-cols-1">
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
            <p className="mb-[9px] text-[0.92rem]">Architecture · Planning · Execution</p>

            <p className="mb-[2px] mt-5 text-[0.92rem] font-bold">Brooklyn</p>
            <p className="mb-[2px] text-[0.92rem]">533 86th St.</p>
            <p className="mb-[9px] text-[0.92rem]">Brooklyn, NY 11209</p>

            <p className="mb-[2px] mt-4 text-[0.92rem] font-bold">Nashville</p>
            <p className="mb-[2px] text-[0.92rem]">315 Deaderick Street, Suite 1550</p>
            <p className="mb-[9px] text-[0.92rem]">Nashville, TN 37238</p>
          </div>

          <div>
            <h4 className="mb-4 text-[0.72rem] uppercase tracking-[0.14em] text-white/55">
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
            <h4 className="mb-4 text-[0.72rem] uppercase tracking-[0.14em] text-white/55">
              Opening Hours
            </h4>
            <p className="mb-[9px] text-[0.92rem]">Monday – Friday 9am – 6pm</p>
            <p className="mb-[9px] text-[0.92rem]">Saturday 10am – 2pm</p>
            <p className="mb-[9px] text-[0.92rem]">Sunday Closed</p>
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

          <div>
            <h4 className="mb-4 text-[0.72rem] uppercase tracking-[0.14em] text-white/55">
              Social
            </h4>
            <p className="mb-[9px] text-[0.92rem]">
              <Link href="#">Facebook</Link>
            </p>
            <p className="mb-[9px] text-[0.92rem]">
              <Link href="#">Instagram</Link>
            </p>
            <p className="mb-[9px] text-[0.92rem]">
              <Link href="#">Yelp</Link>
            </p>
            <p className="mb-[9px] text-[0.92rem]">
              <Link href="#">Google Maps</Link>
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
