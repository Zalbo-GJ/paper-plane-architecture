import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Dutchess Community College — Paper Plane Architecture",
  description:
    "Dutchess Community College, Fishkill, New York — academic planning and workforce education environments for automotive technology, science, architecture, construction management, technical training, classrooms, faculty, and student support.",
};

const IMG = "/work/dutchess-community-college";

const programs = [
  {
    n: "01",
    title: "Automotive Technology",
    body: "Hands-on service bays, vehicle lifts, instructional equipment, storage, and support functions planned for safe technical training.",
  },
  {
    n: "02",
    title: "Architecture & Construction",
    body: "Computer design, project-based learning, modeling, collaboration, and faculty support arranged around how students actually work.",
  },
  {
    n: "03",
    title: "HVAC & Technical Training",
    body: "Specialized teaching and simulation environments coordinated around equipment, utilities, power, exhaust, and flexible instruction.",
  },
  {
    n: "04",
    title: "Science Laboratories",
    body: "Purpose-built laboratories combining durable casework, integrated utilities, instructional technology, storage, and instructor visibility.",
  },
  {
    n: "05",
    title: "Flexible Classrooms",
    body: "Technology-enabled rooms supporting lecture, demonstration, software instruction, collaboration, and changing furniture arrangements.",
  },
  {
    n: "06",
    title: "Student & Faculty Support",
    body: "Advising, offices, conference rooms, lounges, and shared spaces that extend learning beyond the scheduled classroom.",
  },
];

const experience = [
  {
    title: "Flexible Instruction",
    body: "Rooms support lecture, demonstration, technical exercises, group work, and changing educational needs.",
    image: `${IMG}/exp-flexible-classroom.jpg`,
    alt: "Flexible technical classroom",
  },
  {
    title: "Collaboration",
    body: "Meeting and shared spaces connect academic programs, faculty, students, and outside partners.",
    image: `${IMG}/exp-conference-room.jpg`,
    alt: "Conference and instructional room",
  },
  {
    title: "Faculty Support",
    body: "Accessible work areas strengthen mentoring, advising, curriculum development, and daily coordination.",
    image: `${IMG}/exp-faculty-support.jpg`,
    alt: "Faculty support area",
  },
  {
    title: "Clear Connections",
    body: "Circulation and wayfinding make a complex mix of programs feel coherent and easy to navigate.",
    image: `${IMG}/exp-corridor.jpg`,
    alt: "Completed academic corridor",
  },
];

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

        {/* STORY */}
        <section className="py-[clamp(100px,14vh,170px)]">
          <Container className="grid grid-cols-[0.75fr_1.25fr] items-start gap-[8vw] px-[clamp(24px,4vw,74px)] max900:grid-cols-1 max900:gap-[38px]">
            <div>
              <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
                The Challenge
              </span>
              <h2 className="mt-[18px] max-w-[12ch] text-[clamp(2.7rem,5vw,4.8rem)] font-extrabold leading-[0.95] tracking-[-0.01em]">
                Bring highly
                <br />
                specialized
                <br />
                programs
                <br />
                together
                <br />
                inside an
                <br />
                existing
                <br />
                building.
              </h2>
            </div>
            <div>
              <p className="text-[clamp(1.14rem,1.55vw,1.35rem)] leading-[1.6] text-[#2c2925]">
                The project had to support very different modes of
                learning—from automotive service and technical simulation to
                science laboratories, architecture and construction
                management, computer instruction, meetings, advising, and
                informal student collaboration.
              </p>
              <div className="my-[48px] max-w-[46ch] border-l-[3px] border-accent pl-[25px] font-display text-[clamp(1.8rem,3.1vw,2.8rem)] font-normal leading-[1.18] tracking-[-0.03em]">
                The goal was not simply to fit programs into rooms. It was
                to create one understandable academic ecosystem.
              </div>
              <p className="text-[clamp(1.14rem,1.55vw,1.35rem)] leading-[1.6] text-[#2c2925]">
                Paper Plane Architecture organized the building around
                identifiable academic neighborhoods, placing
                infrastructure-intensive spaces next to the support
                functions they depend on while connecting departments
                through circulation, faculty areas, student services, and
                shared learning spaces.
              </p>
            </div>
          </Container>
        </section>

        {/* EDITORIAL */}
        <section className="pb-[clamp(100px,14vh,170px)]">
          <Container className="grid grid-cols-[1.2fr_0.8fr] items-start gap-4 px-[clamp(24px,4vw,74px)] max900:grid-cols-1">
            <div className="relative h-[clamp(460px,74vh,900px)] max900:aspect-square max900:h-auto">
              <Image
                src={`${IMG}/editorial-automotive-shop.jpg`}
                alt="Automotive technology training shop"
                fill
                sizes="(max-width: 900px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
            <div className="grid gap-4">
              <div className="relative h-[clamp(222px,37vh,442px)] max900:aspect-square max900:h-auto">
                <Image
                  src={`${IMG}/editorial-computer-lab.jpg`}
                  alt="Computer learning laboratory"
                  fill
                  sizes="(max-width: 900px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
              <div className="relative h-[clamp(222px,37vh,442px)] max900:aspect-square max900:h-auto">
                <Image
                  src={`${IMG}/editorial-student-lounge.jpg`}
                  alt="Student lounge and informal collaboration space"
                  fill
                  sizes="(max-width: 900px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Container>
        </section>

        {/* PROGRAMS */}
        <section className="bg-white py-[clamp(100px,14vh,170px)]">
          <Container>
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              Connected Academic Programs
            </span>
            <h2 className="mt-[18px] max-w-[14ch] text-[clamp(2.7rem,5vw,4.8rem)] font-medium leading-[0.95]">
              Different disciplines. One coordinated learning environment.
            </h2>
            <div className="mt-[54px] border-t border-line">
              {programs.map((p) => (
                <div
                  key={p.n}
                  className="grid grid-cols-[90px_1fr_1fr] items-start gap-[4vw] border-b border-line py-8 max900:grid-cols-[60px_1fr]"
                >
                  <div className="font-display text-[2.4rem] leading-none text-accent">
                    {p.n}
                  </div>
                  <h3 className="text-[clamp(1.5rem,2.3vw,2rem)] leading-[1.05]">
                    {p.title}
                  </h3>
                  <p className="text-[1rem] leading-[1.6] text-muted max900:col-start-2">
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* PLAN */}
        <section className="bg-ink py-[clamp(100px,14vh,170px)] text-white">
          <Container>
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              Planning Strategy
            </span>
            <h2 className="mb-[26px] mt-[18px] max-w-[14ch] text-[clamp(2.8rem,5.4vw,5rem)] font-medium leading-[1]">
              Program organization makes complexity understandable.
            </h2>
            <p className="max-w-[62ch] text-[clamp(1.1rem,1.5vw,1.3rem)] leading-[1.7] text-white/76">
              The floor plans coordinate specialized training, science,
              classrooms, faculty, administration, circulation, storage, and
              student support as one system. Each level has a clear
              operational role while remaining connected to the overall
              academic experience.
            </p>
            <div className="mt-[55px] grid grid-cols-3 gap-5 max900:grid-cols-1">
              <div>
                <div className="bg-white p-[14px]">
                  <Image
                    src={`${IMG}/plan-site.jpg`}
                    alt="Site plan with existing campus building and new site improvements"
                    width={2000}
                    height={1500}
                    sizes="(max-width: 900px) 100vw, 33vw"
                    className="aspect-[1.55/1] h-auto w-full object-contain"
                  />
                </div>
                <h3 className="font-display mx-2 mt-4 text-[1.4rem]">
                  Site Plan
                </h3>
                <p className="mx-2 mb-2 mt-[7px] text-[0.89rem] text-white/70">
                  Existing campus building, new pavilion, and expanded green
                  space integrated with campus parking.
                </p>
              </div>
              <div>
                <div className="bg-white p-[14px]">
                  <Image
                    src={`${IMG}/plan-first-floor.jpg`}
                    alt="First floor program organization plan"
                    width={2000}
                    height={1500}
                    sizes="(max-width: 900px) 100vw, 33vw"
                    className="aspect-[1.55/1] h-auto w-full object-contain"
                  />
                </div>
                <h3 className="font-display mx-2 mt-4 text-[1.4rem]">
                  First Floor
                </h3>
                <p className="mx-2 mb-2 mt-[7px] text-[0.89rem] text-white/70">
                  Automotive training, classrooms, entry, administration,
                  support functions, and service access.
                </p>
              </div>
              <div>
                <div className="bg-white p-[14px]">
                  <Image
                    src={`${IMG}/plan-second-floor.jpg`}
                    alt="Second floor academic program plan"
                    width={2000}
                    height={1500}
                    sizes="(max-width: 900px) 100vw, 33vw"
                    className="aspect-[1.55/1] h-auto w-full object-contain"
                  />
                </div>
                <h3 className="font-display mx-2 mt-4 text-[1.4rem]">
                  Second Floor
                </h3>
                <p className="mx-2 mb-2 mt-[7px] text-[0.89rem] text-white/70">
                  Architecture, construction management, HVAC, science,
                  classrooms, faculty, and student support.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* EXPERIENCE */}
        <section className="py-[clamp(100px,14vh,170px)]">
          <Container>
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              The Learning Experience
            </span>
            <h2 className="mb-[55px] mt-[18px] max-w-[14ch] text-[clamp(2.7rem,5vw,4.8rem)] font-medium leading-[0.95]">
              Spaces built around how students learn, work, and connect.
            </h2>
            <div className="grid grid-cols-2 gap-4 max900:grid-cols-1">
              {experience.map((item) => (
                <article
                  key={item.title}
                  className="group relative min-h-[560px] overflow-hidden bg-[#111] text-white max900:min-h-[440px]"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                    className="scale-[1.02] object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_42%,rgba(0,0,0,.8))]" />
                  <div className="absolute inset-x-[28px] bottom-[28px] z-[2]">
                    <h3 className="text-[clamp(1.8rem,3vw,2.8rem)] leading-none">
                      {item.title}
                    </h3>
                    <p className="mt-[10px] max-w-[42ch] text-[0.95rem] leading-[1.5] text-[#ddd]">
                      {item.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* CONSTRUCTION */}
        <section className="bg-soft py-[clamp(95px,13vh,155px)]">
          <Container>
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              From Planning to Construction
            </span>
            <h2 className="mb-[45px] mt-[18px] max-w-[16ch] text-[clamp(2.5rem,4.7vw,4.3rem)] font-medium leading-[0.98]">
              Technical coordination becomes visible before the finished
              spaces appear.
            </h2>
            <div className="grid grid-cols-2 gap-4 max900:grid-cols-1">
              <figure className="bg-white">
                <div className="relative aspect-[3/2]">
                  <Image
                    src={`${IMG}/construction-framing.jpg`}
                    alt="Framing and building systems under construction"
                    fill
                    sizes="(max-width: 720px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-3 text-[0.8rem] text-muted">
                  New framing, systems, and infrastructure coordinated
                  within the existing building.
                </figcaption>
              </figure>
              <figure className="bg-white">
                <div className="relative aspect-[3/2]">
                  <Image
                    src={`${IMG}/construction-academic-space.jpg`}
                    alt="Academic space under construction"
                    fill
                    sizes="(max-width: 720px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-3 text-[0.8rem] text-muted">
                  Large teaching environments taking shape before finishes
                  and equipment installation.
                </figcaption>
              </figure>
            </div>
          </Container>
        </section>

        {/* OUTCOME */}
        <section className="bg-accent py-[clamp(110px,15vh,180px)] text-white">
          <Container className="grid grid-cols-[1.05fr_0.95fr] items-end gap-[8vw] max900:grid-cols-1 max900:gap-[38px]">
            <h2 className="max-w-[12ch] text-[clamp(3.1rem,6vw,6rem)] font-medium leading-[0.95]">
              More than renovated rooms—a platform for student success.
            </h2>
            <p className="max-w-[51ch] text-[clamp(1.15rem,1.7vw,1.4rem)] leading-[1.6] text-white/93">
              The completed and planned environments connect hands-on
              instruction, technical skill-building, flexible teaching,
              faculty collaboration, and student services within a
              coherent academic identity. The project demonstrates how
              careful planning can transform an existing building into an
              adaptable center for workforce education and long-term
              growth.
            </p>
          </Container>
        </section>

        {/* GALLERY */}
        <section className="py-[clamp(90px,12vh,150px)]">
          <Container>
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              Project Photography
            </span>
            <h2 className="mb-[42px] mt-[18px] text-[clamp(2.3rem,4vw,3.4rem)] font-medium">
              Learning spaces, support spaces, and the connections between
              them.
            </h2>
            <div className="grid grid-cols-[1.2fr_0.8fr] gap-4 max900:grid-cols-1">
              <div className="relative h-[clamp(380px,58vh,636px)]">
                <Image
                  src={`${IMG}/gallery-science-lab.jpg`}
                  alt="Science teaching laboratory"
                  fill
                  sizes="(max-width: 900px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
              <div className="grid gap-4">
                <div className="relative min-h-[310px]">
                  <Image
                    src={`${IMG}/gallery-computer-lab.jpg`}
                    alt="Computer laboratory"
                    fill
                    sizes="(max-width: 900px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative min-h-[310px]">
                  <Image
                    src={`${IMG}/gallery-exterior-dusk.jpg`}
                    alt="Dutchess Community College campus exterior at dusk"
                    fill
                    sizes="(max-width: 900px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* FINAL CTA */}
        <section className="border-t border-line py-[clamp(130px,19vh,230px)] text-center">
          <Container className="mx-auto max-w-[760px]">
            <h2 className="mx-auto max-w-[16ch] text-[clamp(3rem,7vw,5.4rem)] font-bold leading-[1.05] tracking-[-0.02em]">
              Great educational environments prepare students for the work
              that shapes communities.
            </h2>
            <p className="mx-auto mt-6 max-w-[46ch] text-[0.9rem] leading-[1.6] text-muted">
              Planning a new academic, technical, or workforce education
              environment?
            </p>
            <Link
              href="/contact"
              className="mt-10 inline-block rounded-full border-[1.5px] border-ink px-[33px] py-[15px] text-[0.8rem] font-bold uppercase tracking-[0.15em] transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white"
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
