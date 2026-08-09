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
const serif = { fontFamily: "Georgia, 'Times New Roman', serif" };

const metrics = [
  { k: "Area", v: "65,000 SF" },
  { k: "Construction Cost", v: "$10.5M" },
  { k: "Classrooms", v: "29" },
  { k: "Planned Capacity", v: "Up to 725" },
  { k: "Original / Addition", v: "1953 / 1983" },
  { k: "Opening", v: "July 24, 2026" },
];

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
            <span className="mb-[18px] block text-[11px] uppercase tracking-[0.19em] text-white/[0.74]">
              Cookeville, Tennessee · Comprehensive School Renovation
            </span>
            <h1
              className="max-w-[1040px] text-[clamp(60px,8.3vw,128px)] font-normal leading-[0.89] tracking-[-0.05em] max560:text-[53px]"
              style={serif}
            >
              Park View Early Learning Academy
            </h1>
            <div className="mt-[29px] flex flex-wrap gap-x-7 gap-y-2 text-[12px] uppercase tracking-[0.12em] text-white/[0.76]">
              <span>65,000 SF</span>
              <span>$10.5M</span>
              <span>29 Classrooms</span>
              <span>Opened July 24, 2026</span>
            </div>
          </Container>
        </section>

        {/* STATEMENT */}
        <section className="flex min-h-[72svh] items-center justify-center bg-ink py-[100px] text-center text-white">
          <Container>
            <p
              className="mx-auto max-w-[1250px] text-[clamp(48px,6.5vw,100px)] font-normal leading-[1.02] tracking-[-0.045em]"
              style={serif}
            >
              Renewing a 1953 school and its 1983 addition as{" "}
              <span className="text-[#d8795f]">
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
          <div className="absolute bottom-7 left-[clamp(24px,4vw,74px)] z-[2] text-[11px] uppercase tracking-[0.16em] text-white">
            A 65,000-square-foot campus renewed for its next generation
          </div>
        </div>

        {/* METRICS */}
        <section className="py-[115px] max900:py-[70px]">
          <Container className="grid grid-cols-[0.9fr_1.1fr] gap-[90px] max900:grid-cols-1 max900:gap-10">
            <div className="border-l-[3px] border-[#a2472f] pl-6">
              <h2 className="text-[clamp(35px,4vw,58px)] font-bold uppercase leading-[1.08] text-[#a2472f]">
                Park View Early Learning Academy
              </h2>
              <h3 className="mb-1 mt-[18px] text-[22px] font-bold">
                Cookeville, Tennessee
              </h3>
              <p className="m-0 text-muted">Completed school transformation</p>
            </div>
            <div className="grid grid-cols-3 gap-x-7 gap-y-8 max560:grid-cols-1">
              {metrics.map((m) => (
                <div key={m.k}>
                  <small className="mb-2 block text-[10px] uppercase tracking-[0.14em] text-muted">
                    {m.k}
                  </small>
                  <strong className="block text-[clamp(25px,2.6vw,40px)] text-[#163a63]">
                    {m.v}
                  </strong>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* PROJECT VISION */}
        <section className="border-t border-line py-[clamp(100px,14vh,170px)]">
          <Container className="grid grid-cols-[0.5fr_1.5fr] gap-[7vw] max900:grid-cols-1 max900:gap-6">
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              Project Vision
            </span>
            <div>
              <h2 className="max-w-[16ch] text-[clamp(2.4rem,4.5vw,4rem)] font-medium leading-[1.03] tracking-[-0.03em]">
                Make different generations of construction feel like one
                school.
              </h2>
              <p className="mt-[26px] max-w-[70ch] text-[clamp(1.1rem,1.5vw,1.35rem)] leading-[1.7] text-[#2c2a27]">
                Working with ESG as the project management team, Paper Plane
                Architecture led programming, architectural design,
                construction documents, permitting, and limited construction
                administration for the comprehensive renovation.
              </p>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
