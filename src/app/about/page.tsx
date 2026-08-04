import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "About — Paper Plane Architecture",
  description:
    "Paper Plane Architecture is a principal-led practice — the architect you meet is the architect who stays with your project from first meeting to final completion.",
};

const timeline = [
  {
    year: "Louisiana Tech",
    event: "Bachelor of Science in Architecture — Louisiana Tech University",
  },
  { year: "2008", event: "Summer internship — first steps in professional practice" },
  { year: "2009", event: "Joined M3A Architecture full-time" },
  { year: "2017", event: "Became a licensed architect" },
  {
    year: "2018",
    event: "Moved to New York City and founded Paper Plane Architecture",
  },
  { year: "2021", event: "Earned NCARB certification" },
  {
    year: "Today",
    event:
      "Leading educational, commercial, religious, and institutional projects across multiple states",
  },
];

const credentials = [
  { k: "Firm", v: "Paper Plane Architecture, PLLC" },
  { k: "Principal", v: "Janiel Collaqi, AIA, NCARB" },
  { k: "Founded", v: "2018" },
  { k: "Principal experience", v: "17+ years" },
  { k: "Licensed", v: "10+ states" },
  { k: "Focus", v: "K-12 · Higher Ed · Religious · Commercial" },
];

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
            <h1 className="mt-[26px] max-w-[15ch] font-display text-[clamp(3rem,8vw,7rem)] font-medium leading-[0.94] tracking-[-0.03em]">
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

        {/* PRINCIPAL */}
        <section className="bg-ink py-[clamp(90px,12vh,150px)] text-white">
          <Container className="grid grid-cols-[0.95fr_1.05fr] items-center gap-[7vw] max900:grid-cols-1 max900:gap-11">
            <div className="relative aspect-[4/5] border border-white/20">
              <Image src="/yanni.jpg" alt="Janiel Collaqi" fill className="object-cover" />
            </div>

            <div>
              <span className="text-[0.75rem] font-bold uppercase tracking-[0.11em] text-accent">
                Meet the Architect
              </span>
              <h2 className="mt-[18px] font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.04] tracking-[-0.04em]">
                Janiel Collaqi
              </h2>
              <div className="mt-[14px] text-[0.95rem] uppercase tracking-[0.06em] text-white/60">
                Principal &amp; Founder · AIA, NCARB{" "}
                <span className="normal-case tracking-normal text-white/45">
                  (pronounced &quot;Yannis&quot;)
                </span>
              </div>
              <p className="mt-7 max-w-[56ch] text-[1.12rem] leading-[1.8] text-white/80">
                Janiel Collaqi began his architectural career in 2008 as a
                summer intern before joining M3A Architecture full-time in
                2009. Over the next eight years he helped lead educational,
                commercial, religious, and institutional projects, becoming a
                licensed architect in 2017. He then moved to New York City and
                founded Paper Plane Architecture in 2018 with a simple belief:
                the architect who understands a project best should remain
                accountable for its success — from the first conversation
                through construction.
              </p>
              <p className="mt-[34px] max-w-[40ch] border-t border-white/20 pt-[30px] text-[clamp(1.4rem,2.2vw,1.9rem)] font-medium leading-[1.35]">
                &quot;I love solving the puzzle behind every project.
                That&apos;s why I started Paper Plane Architecture.&quot;
              </p>

              <div className="mt-10 grid max-w-[520px] grid-cols-2 gap-[34px] border-t border-white/20 pt-7">
                <div>
                  <strong className="block font-display text-[clamp(1.9rem,3vw,2.5rem)] font-medium leading-none">
                    17+
                  </strong>
                  <span className="mt-[10px] block text-[0.84rem] leading-[1.5] text-white/60">
                    Years of Professional Experience
                  </span>
                </div>
                <div>
                  <strong className="block font-display text-[clamp(1.9rem,3vw,2.5rem)] font-medium leading-none">
                    2018
                  </strong>
                  <span className="mt-[10px] block text-[0.84rem] leading-[1.5] text-white/60">
                    Paper Plane Architecture Founded
                  </span>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* TEAM */}
        <section className="py-[clamp(90px,12vh,150px)]">
          <Container>
            <div className="mb-14 max-w-[60ch]">
              <h2 className="m-0 font-display text-[clamp(2.4rem,5vw,4.4rem)] font-medium leading-[0.95] tracking-[-0.05em]">
                The team behind the work.
              </h2>
              <p className="mt-5 max-w-[56ch] text-[1.12rem] leading-[1.7] text-muted">
                You work directly with the principal — supported by an
                experienced team that carries projects through with the same
                standard of care and coordination.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-[34px] max900:grid-cols-2 max560:max-w-[360px] max560:grid-cols-1">
              {[1, 2, 3].map((i) => (
                <article key={i}>
                  <div className="mb-[22px] flex aspect-[4/5] items-center justify-center bg-soft p-5 text-center text-[0.72rem] uppercase leading-[1.8] tracking-[0.08em] text-muted">
                    Team member photo
                  </div>
                  <h3 className="font-display text-[1.5rem] font-medium leading-none">
                    [ Name ]
                  </h3>
                  <div className="my-3 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-accent">
                    [ Role / Title ]
                  </div>
                  <p className="text-[0.98rem] leading-[1.65] text-muted">
                    [ One line on what they bring. ]
                  </p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* TIMELINE */}
        <section className="border-t border-line py-[clamp(90px,12vh,150px)]">
          <Container>
            <h2 className="m-0 mb-[clamp(50px,7vh,80px)] font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-medium leading-[0.95] tracking-[-0.05em]">
              The short version.
            </h2>
            <div>
              {timeline.map((row, i) => (
                <div
                  key={row.year}
                  className={`grid grid-cols-[200px_1fr] items-baseline gap-[5vw] border-t border-line py-7 max560:grid-cols-1 max560:gap-[6px] max560:py-[22px] ${
                    i === timeline.length - 1 ? "border-b" : ""
                  }`}
                >
                  <div className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-medium leading-none tracking-[-0.03em] text-accent">
                    {row.year}
                  </div>
                  <div className="text-[1.15rem] leading-[1.5] text-[#2c2a27]">
                    {row.event}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* WHY PAPER PLANE */}
        <section className="bg-soft py-[clamp(90px,12vh,150px)]">
          <Container className="grid grid-cols-[0.8fr_1.2fr] items-start gap-[7vw] max900:grid-cols-1 max900:gap-8">
            <h2 className="m-0 font-display text-[clamp(2.4rem,5vw,4.4rem)] font-medium leading-[0.95] tracking-[-0.05em]">
              Why
              <br />
              Paper Plane
            </h2>
            <div>
              <p className="mb-[34px] text-[clamp(1.3rem,2vw,1.7rem)] font-medium leading-[1.45]">
                We don&apos;t stop until we&apos;ve found the best solution to
                the puzzle — the one that fits the budget, the site, and the
                way the building will actually be built.
              </p>
              <p className="mb-[22px] max-w-[60ch] text-[1.1rem] leading-[1.8] text-[#2c2a27]">
                Every project is a set of decisions: budget, schedule, codes,
                funding, community, contractor, future growth. Our job is to
                make sure the important ones are the right ones — before they
                become expensive problems.
              </p>
              <p className="mb-[22px] max-w-[60ch] text-[1.1rem] leading-[1.8] text-[#2c2a27]">
                That&apos;s why we invest the time up front to understand the
                existing building, align the work with available funding, and
                develop construction documents thorough enough to reduce
                uncertainty once construction begins. When something goes
                wrong on site, we lead the team to a solution that protects
                the owner&apos;s time and budget.
              </p>
              <p className="max-w-[60ch] text-[1.1rem] leading-[1.8] text-[#2c2a27]">
                Architecture is about more than designing buildings.
                It&apos;s about helping people make confident decisions that
                shape their communities for years to come. It&apos;s work
                that rewards curiosity, research, and a willingness to stay
                responsible for the outcome — that&apos;s the responsibility
                we enjoy, and it&apos;s why we do this.
              </p>
            </div>
          </Container>
        </section>

        {/* CREDENTIALS + STUDIOS */}
        <section className="py-[clamp(90px,12vh,150px)]">
          <Container className="grid grid-cols-2 gap-[6vw] max900:grid-cols-1 max900:gap-[50px]">
            <div>
              <h2 className="m-0 mb-[26px] font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[0.95] tracking-[-0.04em]">
                Credentials &amp; Reach
              </h2>
              {credentials.map((row) => (
                <div
                  key={row.k}
                  className="flex justify-between gap-5 border-t border-line py-4"
                >
                  <span className="text-[0.9rem] tracking-[0.02em] text-muted">
                    {row.k}
                  </span>
                  <span className="text-right font-medium">{row.v}</span>
                </div>
              ))}
              <p className="mt-[22px] text-[0.98rem] leading-[1.7] text-muted">
                Deep familiarity with educational facilities, commercial
                projects, New York City agency review, funding documentation,
                and occupied-building renovations.
              </p>
            </div>

            <div>
              <h2 className="m-0 mb-[26px] font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[0.95] tracking-[-0.04em]">
                Studios
              </h2>
              <div className="mt-[26px]">
                <h3 className="mb-[6px] font-display text-[1.3rem] font-medium">
                  New York
                </h3>
                <p className="leading-[1.6] text-muted">
                  1270 Avenue of the Americas, 7th Floor
                  <br />
                  New York, NY 10020
                </p>
              </div>
              <div className="mt-[26px]">
                <h3 className="mb-[6px] font-display text-[1.3rem] font-medium">
                  Brooklyn
                </h3>
                <p className="leading-[1.6] text-muted">
                  533 86th Street
                  <br />
                  Brooklyn, NY 11209
                </p>
              </div>
              <div className="mt-[26px]">
                <h3 className="mb-[6px] font-display text-[1.3rem] font-medium">
                  Contact
                </h3>
                <p className="leading-[1.6] text-muted">
                  <Link href="mailto:Info@PaperPlaneArchitecture.com">
                    Info@PaperPlaneArchitecture.com
                  </Link>
                  <br />
                  347-652-0117
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* CTA */}
        <section className="bg-ink py-[clamp(130px,20vh,230px)] text-center text-white">
          <Container>
            <h2 className="mx-auto max-w-[18ch] font-display text-[clamp(2.8rem,7vw,6rem)] font-medium leading-[1] tracking-[-0.04em]">
              Every project begins with important decisions. Let&apos;s make
              the first ones together.
            </h2>
            <Link
              href="/contact"
              className="mt-11 inline-block rounded-full border-[1.5px] border-white px-[34px] py-4 text-[0.82rem] font-bold uppercase tracking-[0.16em] transition-colors duration-300 hover:border-accent hover:bg-accent"
            >
              Start the Conversation
            </Link>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
