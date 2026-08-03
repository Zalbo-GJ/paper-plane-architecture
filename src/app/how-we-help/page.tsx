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
      </main>
      <Footer />
    </>
  );
}
