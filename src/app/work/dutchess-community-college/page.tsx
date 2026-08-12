import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Dutchess Community College — Paper Plane Architecture",
  description:
    "Dutchess Community College, Fishkill, New York — academic planning and workforce education environments for automotive technology, science, architecture, construction management, technical training, classrooms, faculty, and student support.",
};

const IMG = "/work/dutchess-community-college";

export default function DutchessCaseStudyPage() {
  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#111]">
          <Image
            src={`${IMG}/hero-automotive.jpg`}
            alt="Automotive technology training lab at Dutchess Community College"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_56%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.08)_15%,rgba(0,0,0,.04)_42%,rgba(0,0,0,.86)_100%)]" />
          <Container className="relative z-[2] py-[72px] pt-[195px] text-white">
            <div className="mb-5 flex flex-wrap items-center gap-[13px]">
              <span className="bg-accent px-[11px] py-[6px] text-[0.61rem] font-bold uppercase tracking-[0.16em]">
                Higher Education
              </span>
              <span className="text-[0.69rem] font-bold uppercase tracking-[0.22em]">
                Fishkill, New York
              </span>
            </div>
            <h1 className="max-w-[11ch] text-[clamp(3.6rem,8.5vw,8.4rem)] font-medium leading-[0.93] tracking-[-0.045em]">
              Dutchess Community College
            </h1>
            <p className="mt-[27px] max-w-[60ch] text-[clamp(1.16rem,1.7vw,1.55rem)] leading-[1.5] text-white/92">
              Workforce education environments designed for hands-on
              learning, technical skill-building, collaboration, and
              long-term academic growth.
            </p>
          </Container>
          <div className="absolute bottom-[32px] right-[4.5vw] z-[3] text-[0.64rem] uppercase tracking-[0.2em] text-white/65">
            Scroll to Explore
          </div>
        </section>

        {/* MANIFESTO */}
        <section className="py-[clamp(120px,18vh,220px)] text-center">
          <Container className="mx-auto max-w-[880px]">
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              Workforce Education
            </span>
            <h2 className="mx-auto mt-[18px] max-w-[15ch] text-[clamp(3rem,7vw,6.4rem)] font-medium leading-[0.93]">
              Students learn by doing—not only by listening.
            </h2>
            <p className="mx-auto mt-[34px] max-w-[56ch] text-[clamp(1.1rem,1.5vw,1.3rem)] leading-[1.6] text-muted">
              Dutchess Community College envisioned a connected environment
              where technical education, science, technology, faculty
              support, and student life could operate together rather than
              as isolated departments.
            </p>
          </Container>
        </section>

        {/* FULLBLEED */}
        <div className="relative h-[min(76vw,900px)] w-full overflow-hidden">
          <Image
            src={`${IMG}/fullbleed-science-lab.jpg`}
            alt="Science laboratory at Dutchess Community College"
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
