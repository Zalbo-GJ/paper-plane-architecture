import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Park View Early Learning Academy — Paper Plane Architecture",
  description:
    "Comprehensive renovation of Park View Early Learning Academy in Cookeville, Tennessee.",
};

const IMG = "/work/park-view-school";

export default function ParkViewCaseStudyPage() {
  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#111]">
          <Image
            src={`${IMG}/hero-bg.jpg`}
            alt="Park View Early Learning Academy"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_48%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.72)_0%,rgba(0,0,0,.32)_43%,rgba(0,0,0,.05)_76%),linear-gradient(180deg,rgba(0,0,0,.08),transparent_45%,rgba(0,0,0,.48))]" />
          <Container className="relative z-[2] py-[72px] pt-[195px] text-white">
            <span className="text-[0.69rem] font-bold uppercase tracking-[0.22em] text-white/80">
              Cookeville, Tennessee · Comprehensive School Renovation
            </span>
            <h1 className="mt-[18px] max-w-[16ch] text-[clamp(3.2rem,7.5vw,7rem)] font-medium leading-[0.92] tracking-[-0.04em]">
              Park View Early Learning Academy
            </h1>
            <div className="mt-[28px] flex flex-wrap gap-x-7 gap-y-2 text-[0.78rem] font-bold uppercase tracking-[0.12em] text-white/80">
              <span>65,000 SF</span>
              <span>$10.5M</span>
              <span>29 Classrooms</span>
              <span>Opened July 24, 2026</span>
            </div>
          </Container>
        </section>

        {/* STATEMENT */}
        <section className="bg-ink py-[clamp(90px,14vh,170px)] text-center text-white">
          <Container>
            <p className="mx-auto max-w-[20ch] text-[clamp(2.2rem,5vw,4.2rem)] font-medium leading-[1.05] tracking-[-0.02em]">
              Renewing a 1953 school and its 1983 addition as{" "}
              <span className="text-accent">
                one cohesive learning environment.
              </span>
            </p>
          </Container>
        </section>

        {/* FULLBLEED: AERIAL */}
        <div className="relative h-[100svh] w-full overflow-hidden">
          <Image
            src={`${IMG}/aerial.jpg`}
            alt="Aerial view of Park View Early Learning Academy"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_72%,rgba(0,0,0,.43))]" />
          <div className="absolute bottom-7 left-6 z-[2] text-[0.72rem] uppercase tracking-[0.16em] text-white">
            A 65,000-square-foot campus renewed for its next generation
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
