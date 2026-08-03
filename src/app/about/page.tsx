import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "About — Paper Plane Architecture",
  description:
    "Paper Plane Architecture is a principal-led practice — the architect you meet is the architect who stays with your project from first meeting to final completion.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        {/* INTRO */}
        <section className="pb-[clamp(60px,8vh,90px)] pt-[clamp(150px,22vh,260px)]">
          <Container>
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              About
            </span>
            <h1 className="mt-[26px] max-w-[15ch] text-[clamp(3rem,8vw,7rem)] font-medium leading-[0.94] tracking-[-0.03em]">
              A principal-led practice, built on decisions made well.
            </h1>
            <p className="mt-[34px] max-w-[60ch] text-[clamp(1.15rem,1.7vw,1.5rem)] leading-[1.6] text-[#2c2a27]">
              The architect you meet is the architect who stays with your
              project — from the first question through final completion.
              That&apos;s not a slogan. It&apos;s how Paper Plane is
              structured.
            </p>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
