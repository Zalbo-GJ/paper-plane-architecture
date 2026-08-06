import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Trousdale County Athletic Complex — Paper Plane Architecture",
  description:
    "Trousdale County Athletic Complex in Hartsville, Tennessee — an 8,000-square-foot field house designed for student athletics, durability, community identity, and long-term value.",
};

const IMG = "/work/trousdale-county-athletic-complex";

export default function TrousdaleCaseStudyPage() {
  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#111]">
          <Image
            src={`${IMG}/hero-dusk.jpg`}
            alt="Trousdale County Athletic Complex at dusk"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_52%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.08)_12%,rgba(0,0,0,.05)_42%,rgba(0,0,0,.88)_100%)]" />
          <Container className="relative z-[2] py-[72px] pt-[195px] text-white">
            <div className="mb-5 flex flex-wrap items-center gap-[13px]">
              <span className="bg-accent px-[11px] py-[6px] text-[0.61rem] font-bold uppercase tracking-[0.16em]">
                K–12 Athletics
              </span>
              <span className="text-[0.69rem] font-bold uppercase tracking-[0.22em]">
                Hartsville, Tennessee
              </span>
            </div>
            <h1 className="max-w-[12ch] text-[clamp(3.5rem,8vw,8rem)] font-medium leading-[0.93] tracking-[-0.045em]">
              Trousdale County Athletic Complex
            </h1>
            <p className="mt-[26px] max-w-[62ch] text-[clamp(1.16rem,1.7vw,1.55rem)] leading-[1.5] text-white/90">
              A durable new home for student athletics—designed to support
              teams, strengthen community identity, and deliver long-term
              value for Trousdale County Schools.
            </p>
          </Container>
          <div className="absolute bottom-[31px] right-[4.5vw] z-[3] text-[0.63rem] uppercase tracking-[0.2em] text-white/60">
            Scroll to Explore
          </div>
        </section>

        {/* MANIFESTO */}
        <section className="py-[clamp(120px,18vh,220px)] text-center">
          <Container className="mx-auto max-w-[880px]">
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              The Core Idea
            </span>
            <h2 className="mx-auto mt-[18px] max-w-[15ch] text-[clamp(3rem,7vw,6.5rem)] font-medium leading-[0.93]">
              A community built around student athletics.
            </h2>
            <p className="mx-auto mt-[34px] max-w-[57ch] text-[clamp(1.1rem,1.5vw,1.3rem)] leading-[1.6] text-muted">
              The District needed more than a replacement field house. It
              needed a place that could support student development, daily
              training, team operations, school pride, and the community
              that gathers around its athletes.
            </p>
          </Container>
        </section>

        {/* FULLBLEED */}
        <div className="relative h-[min(76vw,900px)] w-full overflow-hidden">
          <Image
            src={`${IMG}/fullbleed-entrance.jpg`}
            alt="Trousdale County Athletic Complex main entrance in daylight"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
