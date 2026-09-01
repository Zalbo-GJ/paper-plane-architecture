import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Trousdale County Athletic Complex — Paper Plane Architecture",
  description:
    "Trousdale County Athletic Complex in Hartsville, Tennessee — an 8,000-square-foot field house designed for student athletics, durability, community identity, and long-term value.",
};

const IMG = "/work/trousdale-county-athletic-complex";

const facts = [
  { k: "Client", v: "Trousdale County Schools" },
  { k: "Location", v: "Hartsville, Tennessee" },
  { k: "Field House", v: "8,000 SF", hot: true },
  { k: "New Parking", v: "76 Spaces", hot: true },
  { k: "Sector", v: "K–12 Athletics" },
  { k: "Scope", v: "Building · Site · Utilities" },
  { k: "Focus", v: "Durability & Efficiency" },
  { k: "Status", v: "Completed" },
];

const principles = [
  {
    n: "01",
    title: "Efficient Planning",
    body: "A compact organization places training at the center and surrounds it with the support spaces teams rely on every day.",
  },
  {
    n: "02",
    title: "Durable Materials",
    body: "Robust finishes and straightforward assemblies were selected for high-use athletic environments and easier upkeep.",
  },
  {
    n: "03",
    title: "Clear Circulation",
    body: "Teams, coaches, visitors, equipment, concessions, and public restroom functions can operate without unnecessary conflict.",
  },
  {
    n: "04",
    title: "Flexible Support",
    body: "Locker, storage, coaching, training, and public areas work together as one adaptable operational system.",
  },
  {
    n: "05",
    title: "Community Identity",
    body: "Color, signage, trophies, and the Yellow Jackets mascot turn a functional building into a place the community recognizes as its own.",
  },
];

const experience = [
  {
    title: "Connection to the Field",
    body: "Oversized glazed doors extend training activity toward the field and bring daylight into the building’s central space.",
    image: `${IMG}/exp-weight-room-field.jpg`,
    alt: "Weight room opening toward the athletic field",
  },
  {
    title: "Team Preparation",
    body: "Locker environments support daily routines while reinforcing school colors, pride, and a shared sense of belonging.",
    image: `${IMG}/exp-locker-room-purple.jpg`,
    alt: "Purple team locker room",
  },
  {
    title: "Operational Support",
    body: "Dedicated equipment and uniform storage keeps the athletic program organized and ready for a demanding season.",
    image: `${IMG}/exp-storage.jpg`,
    alt: "Uniform and equipment storage",
  },
  {
    title: "Program History",
    body: "The trophy hall makes team achievement visible and connects current students to the legacy they inherit.",
    image: `${IMG}/exp-trophy-hall.jpg`,
    alt: "Trophy hall with school branding",
  },
];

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

        {/* STORY */}
        <section className="py-[clamp(100px,14vh,170px)]">
          <Container className="grid grid-cols-[0.75fr_1.25fr] items-start gap-[8vw] max900:grid-cols-1 max900:gap-[38px]">
            <div>
              <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
                The Vision
              </span>
              <h2 className="mt-[18px] max-w-[12ch] text-[clamp(2.7rem,5vw,4.8rem)] font-medium leading-[0.95]">
                Replace an aging facility without losing sight of the people
                it serves.
              </h2>
            </div>
            <div>
              <p className="text-[clamp(1.14rem,1.55vw,1.35rem)] leading-[1.6] text-[#2c2925]">
                Trousdale County Schools set out to create a field house
                capable of supporting a growing student-athlete program
                while remaining realistic about cost, maintenance, and
                long-term operation.
              </p>
              <div className="my-[48px] max-w-[46ch] border-l-[3px] border-accent pl-[25px] font-display text-[clamp(1.8rem,3.1vw,2.8rem)] font-medium leading-[1.18] tracking-[-0.03em]">
                The project had to work hard every day—and still feel
                worthy of the pride the community places in its teams.
              </div>
              <p className="text-[clamp(1.14rem,1.55vw,1.35rem)] leading-[1.6] text-[#2c2925]">
                Paper Plane Architecture concentrated the program under one
                efficient roof, organized training, locker, coaching,
                storage, concession, restroom, and public functions around a
                clear circulation system, and extended the improvement into
                the site with new parking and campus access.
              </p>
            </div>
          </Container>
        </section>

        {/* FACTS */}
        <section className="bg-ink py-[clamp(85px,11vh,135px)] text-white">
          <Container>
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              Project at a Glance
            </span>
            <h2 className="mb-[52px] mt-[18px] max-w-[14ch] text-[clamp(2.6rem,5vw,4.6rem)] font-medium leading-[0.95]">
              A focused investment with broad impact.
            </h2>
            <div className="grid grid-cols-4 border-l border-t border-white/[0.16] max900:grid-cols-2 max560:grid-cols-1">
              {facts.map((f) => (
                <div
                  key={f.k}
                  className="min-h-[170px] border-b border-r border-white/[0.16] p-[23px] pt-[28px]"
                >
                  <div className="text-[0.61rem] font-bold uppercase tracking-[0.15em] text-[#8d8d8d]">
                    {f.k}
                  </div>
                  <div
                    className={`mt-5 font-display text-[clamp(1.25rem,2.2vw,1.75rem)] leading-[1.13] ${
                      f.hot ? "text-accent" : ""
                    }`}
                  >
                    {f.v}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* EDITORIAL */}
        <section className="py-[clamp(100px,14vh,170px)]">
          <Container className="grid grid-cols-[1.15fr_0.85fr] items-start gap-4 max900:grid-cols-1">
            <div className="relative h-[clamp(360px,60vh,760px)]">
              <Image
                src={`${IMG}/editorial-weight-room.jpg`}
                alt="High-bay weight and training room"
                fill
                sizes="(max-width: 900px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
            <div className="grid gap-4">
              <div className="relative h-[clamp(175px,29vh,372px)]">
                <Image
                  src={`${IMG}/editorial-trophy-hall.jpg`}
                  alt="Trophy hall and team history display"
                  fill
                  sizes="(max-width: 900px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
              <div className="relative h-[clamp(175px,29vh,372px)]">
                <Image
                  src={`${IMG}/editorial-locker-room.jpg`}
                  alt="Football locker room"
                  fill
                  sizes="(max-width: 900px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Container>
        </section>

        {/* PRINCIPLES */}
        <section className="bg-white py-[clamp(100px,14vh,170px)]">
          <Container>
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              Designed to Last
            </span>
            <h2 className="mt-[18px] max-w-[14ch] text-[clamp(2.7rem,5vw,4.8rem)] font-medium leading-[0.95]">
              Every decision supports daily use, simple maintenance, and
              long-term value.
            </h2>
            <div className="mt-[54px] border-t border-line">
              {principles.map((p) => (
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
          <Container className="grid grid-cols-[0.85fr_1.15fr] items-center gap-[7vw] max900:grid-cols-1 max900:gap-10">
            <div>
              <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
                The Building
              </span>
              <h2 className="mb-[26px] mt-[18px] max-w-[13ch] text-[clamp(2.8rem,5.4vw,5rem)] font-medium leading-[1]">
                An efficient plan centered on training and team operations.
              </h2>
              <p className="max-w-[54ch] text-[clamp(1.08rem,1.45vw,1.27rem)] leading-[1.7] text-white/75">
                The high-bay weight and training room anchors the facility
                and opens directly toward the field. Locker rooms,
                coaches&apos; areas, storage, concessions, public restrooms,
                and the trophy corridor are organized around the core, while
                new parking and site work complete the campus improvement.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 max560:grid-cols-1">
              <div>
                <div className="bg-white p-[15px]">
                  <Image
                    src={`${IMG}/site-plan.jpg`}
                    alt="Trousdale County Athletic Complex site plan"
                    width={2000}
                    height={1500}
                    sizes="(max-width: 900px) 100vw, 27vw"
                    className="h-auto w-full object-contain"
                  />
                </div>
                <div className="mt-3 text-[0.63rem] font-bold uppercase tracking-[0.16em] text-white/60">
                  Site Plan
                </div>
              </div>
              <div>
                <div className="bg-white p-[15px]">
                  <Image
                    src={`${IMG}/floor-plan.jpg`}
                    alt="Trousdale County Athletic Complex floor plan"
                    width={2000}
                    height={1500}
                    sizes="(max-width: 900px) 100vw, 27vw"
                    className="h-auto w-full object-contain"
                  />
                </div>
                <div className="mt-3 text-[0.63rem] font-bold uppercase tracking-[0.16em] text-white/60">
                  Floor Plan
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* EXPERIENCE */}
        <section className="py-[clamp(100px,14vh,170px)]">
          <Container>
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              The Student-Athlete Experience
            </span>
            <h2 className="mb-[55px] mt-[18px] max-w-[14ch] text-[clamp(2.7rem,5vw,4.8rem)] font-medium leading-[0.95]">
              Training, preparation, history, and team identity under one
              roof.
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
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_42%,rgba(0,0,0,.82))]" />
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

        {/* IDENTITY */}
        <section className="bg-soft py-[clamp(100px,14vh,170px)]">
          <Container className="grid grid-cols-[0.8fr_1.2fr] items-center gap-[7vw] max900:grid-cols-1 max900:gap-8">
            <div>
              <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
                Community Identity
              </span>
              <h2 className="mb-[26px] mt-[18px] max-w-[12ch] text-[clamp(2.8rem,5vw,4.8rem)] font-medium leading-[0.95]">
                A building that looks and feels like Trousdale County.
              </h2>
              <p className="text-[clamp(1.1rem,1.5vw,1.3rem)] leading-[1.6] text-muted">
                The illuminated Yellow Jackets mascot, school colors, trophy
                display, and field-facing presence turn the complex into
                more than a support building. It becomes a recognizable
                symbol of athletics, student effort, and community
                investment.
              </p>
            </div>
            <div className="relative aspect-[3/2] max-w-[640px]">
              <Image
                src={`${IMG}/identity-mascot-elevation.jpg`}
                alt="Field-side elevation with illuminated Yellow Jackets mascot"
                fill
                sizes="(max-width: 900px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Container>
        </section>

        {/* OUTCOME */}
        <section className="bg-accent py-[clamp(110px,15vh,180px)] text-white">
          <Container className="grid grid-cols-[1.05fr_0.95fr] items-end gap-[8vw] max900:grid-cols-1 max900:gap-[38px]">
            <h2 className="max-w-[12ch] text-[clamp(3.1rem,6vw,6rem)] font-medium leading-[0.95]">
              A durable home for today&apos;s teams—and generations to come.
            </h2>
            <p className="max-w-[51ch] text-[clamp(1.15rem,1.7vw,1.4rem)] leading-[1.6] text-white/90">
              The completed complex gives Trousdale County Schools an
              efficient, recognizable, and highly functional athletic
              facility. It supports training and team operations,
              strengthens the arrival and field experience, expands site
              capacity, and gives students a place they can be proud to
              represent.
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
              From daylight operations to Friday-night identity.
            </h2>
            <div className="grid grid-cols-[1.2fr_0.8fr] gap-4 max900:grid-cols-1">
              <div className="relative h-[clamp(380px,58vh,636px)]">
                <Image
                  src={`${IMG}/gallery-sunset.jpg`}
                  alt="Trousdale County Athletic Complex at sunset"
                  fill
                  sizes="(max-width: 900px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
              <div className="grid gap-4">
                <div className="relative min-h-[310px]">
                  <Image
                    src={`${IMG}/gallery-aerial.jpg`}
                    alt="Aerial view of the athletic complex and parking"
                    fill
                    sizes="(max-width: 900px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative min-h-[310px]">
                  <Image
                    src={`${IMG}/gallery-mascot-close.jpg`}
                    alt="Close view of the illuminated Yellow Jackets mascot"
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
            <h2 className="mx-auto max-w-[15ch] text-[clamp(3rem,7vw,5.4rem)] font-bold leading-[1.05] tracking-[-0.02em]">
              A great athletic facility supports competition, builds
              community, and gives students a place they are proud to call
              their own.
            </h2>
            <p className="mx-auto mt-6 max-w-[46ch] text-[0.9rem] leading-[1.6] text-muted">
              Planning an athletic facility or campus improvement?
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
