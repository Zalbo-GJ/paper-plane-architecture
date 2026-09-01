import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import WorkGrid from "@/components/WorkGrid";

export const metadata: Metadata = {
  title: "Work — Paper Plane Architecture",
  description:
    "Selected work by Paper Plane Architecture — education, higher education, religious, and commercial projects, built and in progress.",
};

export default function WorkPage() {
  return (
    <>
      <Header solid />
      <main>
        {/* INTRO */}
        <section className="pb-[clamp(50px,7vh,80px)] pt-[clamp(150px,22vh,260px)]">
          <Container>
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              Work
            </span>
            <h1 className="mt-[26px] max-w-[12ch] text-[clamp(3rem,8vw,7rem)] font-medium leading-[0.94] tracking-[-0.03em]">
              The proof, project by project.
            </h1>
            <p className="mt-[34px] max-w-[58ch] text-[clamp(1.15rem,1.7vw,1.5rem)] leading-[1.6] text-[#2c2a27]">
              A selection of our work across education, healthcare,
              religious, commercial, and public-sector projects — built, in
              progress, and in design. Start with the featured projects
              below, or filter by sector.
            </p>
          </Container>
        </section>

        <WorkGrid />
      </main>
      <Footer />
    </>
  );
}
