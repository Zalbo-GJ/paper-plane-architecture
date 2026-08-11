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

const story = [
  {
    heading: "The Challenge",
    body: "Transform a school built in the 1950s and expanded in the 1980s into a modern early learning academy within a fixed budget and strict opening schedule.",
  },
  {
    heading: "The Decision",
    body: "Renovate the entire facility while balancing design, constructability, life safety, schedule, and cost through disciplined planning and practical problem-solving.",
  },
  {
    heading: "The Outcome",
    body: "A completed academy where multiple eras now read as one cohesive campus—opened on time, within budget, and ready for the 2026 school year.",
  },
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
        <section className="border-t border-line py-[130px] max900:py-[80px]">
          <Container className="grid grid-cols-[0.5fr_1.5fr] gap-[95px] max900:grid-cols-1 max900:gap-6">
            <div className="border-l-[3px] border-[#a2472f] pl-[22px]">
              <span className="text-[11px] uppercase tracking-[0.18em] text-muted">
                Project Vision
              </span>
            </div>
            <div>
              <h2
                className="m-0 max-w-[16ch] text-[clamp(48px,6.1vw,92px)] font-normal leading-[1.01] tracking-[-0.043em]"
                style={serif}
              >
                Make different generations of construction feel like one school.
              </h2>
              <p className="mt-[30px] max-w-[910px] text-[clamp(20px,1.85vw,28px)] leading-[1.52] text-[#2c2c2c]">
                Working with ESG as the project management team, Paper Plane
                Architecture led programming, architectural design, construction
                documents, permitting, and limited construction administration
                for the comprehensive renovation.
              </p>
            </div>
          </Container>
        </section>

        {/* CHALLENGE / DECISION / OUTCOME */}
        <section className="bg-ink py-[115px] text-white">
          <Container className="grid grid-cols-3 gap-11 max900:grid-cols-1 max900:gap-9">
            {story.map((item) => (
              <div key={item.heading}>
                <h3
                  className="mb-[18px] text-[clamp(30px,3.1vw,48px)] font-normal"
                  style={serif}
                >
                  {item.heading}
                </h3>
                <p className="m-0 text-[17px] leading-[1.7] text-white/[0.72]">
                  {item.body}
                </p>
              </div>
            ))}
          </Container>
        </section>

        {/* PROGRAM / FLOOR PLAN */}
        <section className="flex min-h-[100svh] items-center bg-white py-[115px]">
          <Container>
            <div className="mb-[42px] grid grid-cols-[0.5fr_1.5fr] gap-[95px] max900:grid-cols-1 max900:gap-4">
              <div className="border-l-[3px] border-[#a2472f] pl-[22px]">
                <span className="text-[11px] uppercase tracking-[0.18em] text-muted">
                  Program
                </span>
              </div>
              <h2
                className="m-0 max-w-[20ch] text-[clamp(46px,5.7vw,85px)] font-normal leading-[1.03] tracking-[-0.04em]"
                style={serif}
              >
                A complete early learning campus organized around daily life.
              </h2>
            </div>
            <div className="bg-white p-[15px]">
              <div className="relative h-[min(68vw,860px)] w-full">
                <Image
                  src={`${IMG}/floor-plan.jpg`}
                  alt="Park View Early Learning Academy floor plan"
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            </div>
          </Container>
        </section>

        {/* FULLBLEED: GYMNASIUM */}
        <div className="relative h-[100svh] w-full overflow-hidden">
          <Image
            src={`${IMG}/gymnasium.jpeg`}
            alt="Renovated gymnasium"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_72%,rgba(0,0,0,.43))]" />
          <div className="absolute bottom-7 left-[clamp(24px,4vw,74px)] z-[2] text-[11px] uppercase tracking-[0.16em] text-white">
            Gymnasium with stage, dressing area, and public restrooms for
            after-hours use
          </div>
        </div>

        {/* LEARNING SPACES */}
        <section className="py-[130px]">
          <Container>
            <div className="flex min-h-[55svh] items-center">
              <h2
                className="m-0 max-w-[1250px] text-[clamp(52px,7vw,106px)] font-normal leading-[1.01] tracking-[-0.045em]"
                style={serif}
              >
                Spaces designed around the scale, movement, and curiosity of
                young learners.
              </h2>
            </div>
            <div className="grid grid-cols-[1.12fr_0.88fr] items-end gap-6 max900:grid-cols-1">
              <div className="relative h-[min(62vw,840px)] max900:h-[360px]">
                <Image
                  src={`${IMG}/classroom-large.jpg`}
                  alt="Renovated early learning classroom"
                  fill
                  sizes="(max-width: 900px) 100vw, 55vw"
                  className="object-cover"
                />
              </div>
              <div className="relative -mb-[76px] h-[min(47vw,620px)] shadow-[0_22px_55px_rgba(0,0,0,0.14)] max900:mb-0 max900:h-[360px]">
                <Image
                  src={`${IMG}/classroom-prek.jpg`}
                  alt="Pre-K classroom with activity areas"
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
            <p className="ml-auto mt-[125px] w-[46%] border-l-[3px] border-[#a2472f] pl-[22px] text-[17px] leading-[1.72] text-[#45413d] max900:mt-12 max900:w-full">
              Twenty-nine classrooms support a planned capacity of up to 725
              students, with durable finishes, daylight, age-appropriate
              furnishings, integrated storage, and clear supervision.
            </p>
          </Container>
        </section>

        {/* SHARED SPACES */}
        <section className="bg-white py-[130px]">
          <Container>
            <div className="grid grid-cols-[1.08fr_0.92fr] items-end gap-6 max900:grid-cols-1">
              <div className="relative h-[min(60vw,810px)] max900:h-[360px]">
                <Image
                  src={`${IMG}/cafeteria.jpg`}
                  alt="Renovated cafeteria"
                  fill
                  sizes="(max-width: 900px) 100vw, 55vw"
                  className="object-cover"
                />
              </div>
              <div className="relative -mb-[70px] h-[min(45vw,610px)] max900:mb-0 max900:h-[360px]">
                <Image
                  src={`${IMG}/kitchen.jpg`}
                  alt="Commercial kitchen"
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="mt-[110px] grid grid-cols-[0.5fr_1.5fr] gap-[95px] max900:mt-14 max900:grid-cols-1 max900:gap-4">
              <span className="text-[11px] uppercase tracking-[0.18em] text-muted">
                Shared Spaces
              </span>
              <div>
                <h3
                  className="m-0 text-[clamp(45px,5.4vw,82px)] font-normal leading-[1.04] tracking-[-0.04em]"
                  style={serif}
                >
                  The renovation extends beyond classrooms.
                </h3>
                <p className="mt-1 max-w-[790px] text-[19px] leading-[1.72] text-[#444]">
                  A renewed cafeteria, commercial kitchen, gymnasium, library,
                  administration areas, public restrooms, and support spaces
                  allow the building to serve students, staff, families, and the
                  broader school community.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* ONE COHESIVE SCHOOL */}
        <section className="grid min-h-[90svh] grid-cols-[0.42fr_0.58fr] max900:grid-cols-1">
          <div className="flex flex-col justify-center p-[clamp(70px,8vw,125px)]">
            <span className="text-[11px] uppercase tracking-[0.18em] text-muted">
              One Cohesive School
            </span>
            <h2
              className="mb-6 mt-[15px] text-[clamp(43px,5vw,74px)] font-normal leading-[1.04] tracking-[-0.038em]"
              style={serif}
            >
              Clear, durable, and ready for daily use.
            </h2>
            <p className="max-w-[46ch] text-[18px] leading-[1.7] text-[#444]">
              Consistent finishes, lighting, doors, flooring, and color bring
              visual continuity to a building assembled across several decades.
            </p>
          </div>
          <div className="relative min-h-[50vh] max900:min-h-[65svh]">
            <Image
              src={`${IMG}/corridor.jpg`}
              alt="Renovated school corridor"
              fill
              sizes="(max-width: 900px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </section>

        {/* FULLBLEED: COURTYARD */}
        <div className="relative h-[100svh] w-full overflow-hidden">
          <Image
            src={`${IMG}/courtyard.jpg`}
            alt="Outdoor courtyard and accessible connections"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_72%,rgba(0,0,0,.43))]" />
          <div className="absolute bottom-7 left-[clamp(24px,4vw,74px)] z-[2] text-[11px] uppercase tracking-[0.16em] text-white">
            Outdoor gathering space and accessible connections between building
            areas
          </div>
        </div>

        {/* CLOSING STATEMENT */}
        <div className="relative flex min-h-[100svh] items-end overflow-hidden">
          <Image
            src={`${IMG}/closing-bg.jpg`}
            alt="Park View Early Learning Academy"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.04),rgba(0,0,0,.76))]" />
          <Container className="relative z-[2] py-[88px] text-white">
            <p
              className="m-0 max-w-[1230px] text-[clamp(48px,6.2vw,92px)] font-normal leading-[1.04] tracking-[-0.042em]"
              style={serif}
            >
              Delivered on time. Within budget. Opened for students on July 24,
              2026.
            </p>
            <span className="mt-7 block text-[11px] uppercase tracking-[0.18em] text-white/[0.68]">
              Park View Early Learning Academy · Cookeville, Tennessee
            </span>
          </Container>
        </div>
      </main>
      <Footer />
    </>
  );
}
