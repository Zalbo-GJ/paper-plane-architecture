import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "How We Help — Paper Plane Architecture",
  description:
    "Paper Plane helps owners make confident decisions before construction begins — reducing uncertainty from planning through final completion.",
};

const phases = [
  {
    id: "define",
    no: "01",
    navLabel: "Define",
    title: "Define the Project",
    worry: "“We’re not even sure we’re asking the right questions yet.”",
    lead: "Before anything is drawn, we make sure the right questions are answered first.",
    body: [
      "We work to understand the mission the building serves, the people who use it, the condition of what already exists, the funding available, the schedule that can’t move, and the approvals ahead. For a school, that means the educational program and the public accountability behind every dollar. For a congregation, the ministry and the way it wants to grow.",
      "Defining the project honestly at the start is what keeps a budget from being set before anyone understands the building.",
    ],
    services: [
      "Existing-building evaluations",
      "Feasibility studies",
      "Needs & program assessment",
      "Funding & budget alignment",
    ],
  },
  {
    id: "plan",
    no: "02",
    navLabel: "Plan",
    title: "Plan Before Designing",
    worry: "“How do we know this fits our budget before we spend on design?”",
    lead: "We test the decisions that carry the most risk while they’re still cheap to change.",
    body: [
      "Options, phasing, scope, and budget get pressure-tested before significant money is committed to design — including the realities of building around an occupied, operating facility. This is where we match what the owner needs against what the budget and the site can actually support, so the project that moves forward is the one that can be built.",
      "Planning before designing is how a scope stops growing after the money is already spent.",
    ],
    services: [
      "Master planning",
      "Options & phasing studies",
      "Constructability review",
      "Budget & scope alignment",
    ],
  },
  {
    id: "approvals",
    no: "03",
    navLabel: "Approvals",
    title: "Navigate Approvals",
    worry: "“The approval process is where projects fall behind.”",
    lead: "We organize the approvals and documentation before they can affect the schedule.",
    body: [
      "Code, agency review, education-facilities requirements, funding documentation, and bidding all get coordinated deliberately rather than reactively. New York institutional projects in particular carry layers of review and funding documentation that a project has to move through in the right order — and we help owners organize those decisions early, before they become schedule problems.",
      "This is the phase where the approval no one saw coming stops being a surprise.",
    ],
    services: [
      "Agency review coordination",
      "Code & life-safety",
      "Funding documentation",
      "Construction documents",
      "Bidding",
    ],
  },
  {
    id: "construction",
    no: "04",
    navLabel: "Construction",
    title: "Stay Through Construction",
    worry: "“Will the architect still be there when problems come up on site?”",
    lead: "The principal who planned the project stays accountable through the build.",
    body: [
      "We remain involved through submittals, questions, site observations, changes, and closeout — and when something does go wrong on site, we lead the team to a solution that protects the owner’s time and budget rather than leaving them to absorb it. The person who understood the project at the start is the same person answering the phone when it matters most.",
      "This is the promise the whole process is built to keep: from the first meeting to final completion.",
    ],
    services: [
      "Construction administration",
      "Submittals & RFIs",
      "Site observation",
      "Change management",
      "Closeout",
    ],
  },
];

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

        {/* STICKY PHASE NAV (offset for the fixed 92px header) */}
        <div className="sticky top-[92px] z-30 border-y border-line bg-paper/90 backdrop-blur-md">
          <Container className="flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {phases.map((p) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                className="whitespace-nowrap border-b-2 border-transparent px-5 pb-[17px] pt-[19px] text-[0.72rem] font-bold uppercase tracking-[0.13em] text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                {p.no} · {p.navLabel}
              </a>
            ))}
          </Container>
        </div>

        {/* PHASES */}
        {phases.map((p, i) => (
          <section
            key={p.id}
            id={p.id}
            className={`scroll-mt-[150px] py-[clamp(80px,11vh,130px)] ${
              i !== 0 ? "border-t border-line" : ""
            }`}
          >
            <Container className="grid grid-cols-[0.9fr_1.1fr] items-start gap-[7vw] max900:grid-cols-1 max900:gap-5">
              <div>
                <div className="mb-6 text-[clamp(3.4rem,7vw,6.5rem)] font-semibold leading-[0.8] text-transparent [-webkit-text-stroke:1.6px_#e30613]">
                  {p.no}
                </div>
                <h2 className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-[1]">
                  {p.title}
                </h2>
                <div className="mt-[26px] max-w-[44ch] border-l-[3px] border-accent pl-5 text-[1.05rem] italic leading-[1.6] text-muted max900:mb-[10px]">
                  {p.worry}
                </div>
              </div>
              <div>
                <p className="mb-[30px] text-[clamp(1.15rem,1.7vw,1.4rem)] leading-[1.6]">
                  {p.lead}
                </p>
                <div className="max-w-[56ch] text-[1.08rem] leading-[1.8] text-[#2c2a27]">
                  {p.body.map((para, idx) => (
                    <p key={idx} className={idx > 0 ? "mt-[18px]" : ""}>
                      {para}
                    </p>
                  ))}
                </div>
                <div className="mt-[34px] border-t border-line pt-[26px]">
                  <div className="mb-4 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-muted">
                    In this phase
                  </div>
                  <ul className="flex flex-wrap gap-x-[10px] gap-y-[9px]">
                    {p.services.map((s) => (
                      <li
                        key={s}
                        className="border border-line px-[15px] py-[9px] text-[0.92rem]"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Container>
          </section>
        ))}

        {/* DIFFERENTIATOR */}
        <section className="bg-accent py-[clamp(100px,15vh,180px)] text-center text-white">
          <Container>
            <h2 className="mx-auto max-w-[22ch] text-[clamp(2.2rem,5vw,4.4rem)] font-medium leading-[1.08]">
              Clients don&apos;t buy drawings. They buy fewer problems.
            </h2>
            <p className="mx-auto mt-[30px] max-w-[52ch] text-[1.15rem] leading-[1.7] text-white/90">
              Construction documents thorough enough to reduce uncertainty
              are also thorough enough to reduce change orders — the
              surprises that cost owners the most, once the building is
              underway.
            </p>
          </Container>
        </section>

        {/* CTA */}
        <section className="bg-ink py-[clamp(130px,20vh,230px)] text-center text-white">
          <Container>
            <h2 className="mx-auto max-w-[18ch] text-[clamp(2.8rem,7vw,6rem)] font-medium leading-[1]">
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
