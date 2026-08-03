import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "How We Help — Paper Plane Architecture",
  description:
    "Paper Plane helps owners make confident decisions before construction begins — reducing uncertainty from planning through final completion.",
};

export default function HowWeHelpPage() {
  return (
    <>
      <Header />
      <main>
        {/* INTRO */}
        <section className="pb-[clamp(60px,8vh,90px)] pt-[clamp(150px,22vh,260px)]">
          <Container>
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              How We Help
            </span>
            <h1 className="mt-[26px] max-w-[15ch] text-[clamp(3rem,8vw,7rem)] font-medium leading-[0.94] tracking-[-0.03em]">
              The hardest decisions come before construction begins.
            </h1>
            <p className="mt-[34px] max-w-[62ch] text-[clamp(1.15rem,1.7vw,1.5rem)] leading-[1.6] text-[#2c2a27]">
              By the time ground breaks, the choices that determine whether a
              project succeeds have already been made. Our job is to help
              owners make those choices well — and to stay accountable for
              them all the way through.
            </p>
          </Container>
        </section>

        {/* PROBLEM FRAMING */}
        <section className="bg-ink py-[clamp(90px,12vh,150px)] text-white">
          <Container>
            <p className="max-w-[24ch] text-[clamp(1.8rem,3.4vw,3rem)] font-medium leading-[1.15] tracking-[-0.02em]">
              Most project problems aren&apos;t design problems. They&apos;re
              decision problems.
            </p>
            <div className="mt-[clamp(50px,7vh,80px)] grid grid-cols-2 gap-[6vw] max900:grid-cols-1 max900:gap-6">
              <p className="max-w-[52ch] text-[1.12rem] leading-[1.8] text-white/80">
                A budget set before anyone understood the building. A scope
                that grew after the money was committed. An approval no one
                saw coming. A drawing set too thin to hold up once
                construction started — and the change orders that followed.
              </p>
              <p className="max-w-[52ch] text-[1.12rem] leading-[1.8] text-white/80">
                None of these are failures of design. They&apos;re failures
                of sequence — decisions made in the wrong order, or before
                the right questions were asked. That&apos;s the part of a
                project we&apos;re built to get right, so the surprises that
                cost owners time and money never get the chance to happen.
              </p>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
