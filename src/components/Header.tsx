import Link from "next/link";
import Container from "./Container";
import BrandMark from "./illustrations/BrandMark";

export default function Header() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-20 w-full text-white mix-blend-difference">
        <Container className="flex min-h-[92px] items-center justify-between">
          <Link
            href="#"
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
            <Link href="#work">Work That Matters</Link>
            <Link href="#impact">Communities</Link>
            <Link href="#how-we-help">How We Help</Link>
            <Link href="#why">Why We Exist</Link>
            <Link href="/contact">Contact</Link>
          </nav>

          <button
            type="button"
            aria-label="Open menu"
            className="hidden border-0 bg-transparent p-0 font-sans text-inherit max900:block"
          >
            Menu
          </button>
        </Container>
      </header>

      {/* Rendered outside the blended header so the mark never inverts. */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex min-h-[92px] w-full items-center">
        <Container className="flex items-center">
          <Link
            href="#"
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
    </>
  );
}
