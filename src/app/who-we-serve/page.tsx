import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import SectorNav from "@/components/SectorNav";

export const metadata: Metadata = {
  title: "Who We Serve — Paper Plane Architecture",
  description:
    "Paper Plane Architecture works with schools, colleges, and institutions that carry the responsibility of decisions affecting people, budgets, and communities.",
};

function SectorBanner({
  tag,
  title,
  image,
  href,
}: {
  tag: string;
  title: string;
  image?: string;
  href?: string;
}) {
  const content = (
    <>
      {image ? (
        <Image
          src={image}
          alt={title}
          fill
          sizes="100vw"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(135deg,#262626,#101010)] px-[30px] text-center text-[0.78rem] uppercase leading-[1.9] tracking-[0.12em] text-[#7d7d7d]">
          {title}
        </div>
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,0,0,.72))]" />
      <div className="absolute bottom-0 left-0 z-[2] p-[34px] sm:p-10">
        <div className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-white/90">
          {tag}
        </div>
        <h2 className="text-[clamp(2.4rem,5vw,4.4rem)] font-medium text-white">
          {title}
        </h2>
      </div>
    </>
  );

  const className =
    "isolate relative mb-[clamp(50px,7vh,80px)] block h-[56vh] min-h-[380px] overflow-hidden bg-[#111]";

  if (href) {
    return href.endsWith(".html") ? (
      <a href={href} className={className}>
        {content}
      </a>
    ) : (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
}

function ProjectCard({
  tag,
  title,
  body,
  image,
  status,
  href,
}: {
  tag: string;
  title: string;
  body: string;
  image?: string;
  status?: string;
  href?: string;
}) {
  const Wrapper = href ? "a" : "article";
  return (
    <Wrapper
      {...(href ? { href } : {})}
      className="group isolate relative h-[340px] overflow-hidden bg-[#111] text-white"
    >
      {image ? (
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
          className="scale-[1.03] object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.09]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(135deg,#242424,#101010)] px-6 text-center text-[0.72rem] uppercase leading-[1.8] tracking-[0.1em] text-[#777]">
          {title}
        </div>
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,0,0,.78))]" />
      {status && (
        <span
          className={`absolute left-4 top-4 z-[3] px-[9px] py-[6px] text-[0.58rem] font-bold uppercase tracking-[0.14em] text-white ${
            status === "Built" ? "bg-accent" : "bg-black/62"
          }`}
        >
          {status}
        </span>
      )}
      <div className="absolute inset-x-[22px] bottom-5 z-[2]">
        <div className="mb-2 text-[0.64rem] font-bold uppercase tracking-[0.18em] text-accent">
          {tag}
        </div>
        <h3 className="text-[1.4rem] font-medium leading-[1.05]">{title}</h3>
        <p className="mt-2 max-w-[34ch] text-[0.82rem] leading-[1.45] text-[#dcdcdc]">
          {body}
        </p>
      </div>
    </Wrapper>
  );
}

export default function WhoWeServePage() {
  return (
    <>
      <Header solid />
      <main>
        {/* INTRO */}
        <section className="pb-[clamp(70px,9vh,110px)] pt-[clamp(150px,22vh,260px)]">
          <Container>
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              Who We Serve
            </span>
            <h1 className="mt-[26px] max-w-[14ch] text-[clamp(3rem,8vw,7rem)] font-medium leading-[0.94] tracking-[-0.03em]">
              Every project is different. The responsibility behind them is
              not.
            </h1>
            <p className="mt-[34px] max-w-[60ch] text-[clamp(1.15rem,1.7vw,1.5rem)] leading-[1.6] text-[#2c2a27]">
              Every owner carries the responsibility of making decisions
              that affect people, budgets, schedules, and communities. Our
              role is to help make those decisions with confidence — before
              construction begins, and through every stage that follows.
            </p>
          </Container>
        </section>

        <SectorNav />

        {/* K-12 EDUCATION */}
        <section id="k12" className="scroll-mt-[150px] border-t border-line py-[clamp(80px,12vh,140px)]">
          <Container>
            <SectorBanner
              tag="Primary Focus"
              title="K–12 Education"
              image="/work/park-view-school/hero-bg.jpg"
              href="/work/park-view-school"
            />

            <p className="max-w-[30ch] text-[clamp(1.3rem,2.4vw,2rem)] font-medium leading-[1.4]">
              Schools are more than buildings — they&apos;re where students
              learn, staff inspire, and communities gather. Every decision
              touches safety, budgets, schedules, and the school day
              itself.
            </p>
            <p className="mb-[clamp(50px,7vh,80px)] mt-5 max-w-[60ch] text-[1.05rem] leading-[1.65] text-muted">
              For many districts, a school project is one of the largest
              public investments they will make for a generation.
            </p>

            <div className="grid grid-cols-2 gap-[6vw] max900:grid-cols-1 max900:gap-11">
              <div>
                <div className="mb-6 border-b border-line pb-[14px] text-[1.4rem] font-medium">
                  Common Challenges
                </div>
                <ul className="list-none">
                  {[
                    "Aging buildings with decades of additions that no longer read as one campus",
                    "Fixed budgets and public accountability for every dollar",
                    "Construction around an occupied, operating school",
                    "State education-facilities review and funding documentation",
                    "Tight summer windows to finish before the first day back",
                    "Community and board expectations to answer to",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3.5 border-b border-line py-[13px] text-[1.05rem]"
                    >
                      <span className="h-[6px] w-[6px] flex-none translate-y-[-2px] bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="mb-6 border-b border-line pb-[14px] text-[1.4rem] font-medium">
                  How We Help
                </div>
                <ul className="list-none">
                  {[
                    "Capital planning",
                    "Existing-building renovations",
                    "Campus improvements & additions",
                    "Athletic facilities",
                    "Occupied-building construction",
                    "Agency approvals & funding alignment",
                    "Construction administration through closeout",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3.5 border-b border-line py-[13px] text-[1.05rem]"
                    >
                      <span className="flex-none font-bold text-accent">
                        →
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-[clamp(56px,8vh,90px)]">
              <div className="mb-[26px] text-[1.4rem] font-medium">
                Featured Work
              </div>
              <div className="grid grid-cols-3 gap-[18px] max900:grid-cols-2 max560:grid-cols-1">
                <ProjectCard
                  tag="Complete Renovation"
                  title="Park View School"
                  body="An aging, multi-era campus unified into one modern elementary school — delivered on schedule and within budget."
                  image="/work/park-view-school/hero-bg.jpg"
                  href="/work/park-view-school"
                />
                <ProjectCard
                  tag="K–12 Athletics"
                  title="Trousdale County Athletic Complex"
                  body="New athletic facilities supporting students, coaches, and community athletics."
                  image="/work/trousdale-county-athletic-complex/fullbleed-entrance.jpg"
                  href="/work/trousdale-county-athletic-complex"
                />
                <ProjectCard
                  tag="Athletics · Campus"
                  title="Morgan County Tennis Complex"
                  body="Campus athletic improvements serving both students and the surrounding community."
                  image="/work/morgan-county-tennis/hero.jpg"
                  href="/work/morgan-county-tennis/index.html"
                />
              </div>
              <Link
                href="/work"
                className="mt-7 inline-block border-b border-accent/50 pb-[3px] text-[0.74rem] font-bold uppercase tracking-[0.14em] text-accent"
              >
                View all K–12 work →
              </Link>
            </div>

            <div className="mt-[clamp(50px,7vh,80px)] max-w-[70ch] border-t-2 border-accent pt-[clamp(40px,5vh,56px)]">
              <div className="mb-4 text-[1.35rem] font-medium">
                Why districts work with Paper Plane
              </div>
              <p className="text-[clamp(1.1rem,1.6vw,1.35rem)] leading-[1.6] text-[#2c2a27]">
                School districts choose Paper Plane because we invest the
                time to understand the existing building, align the
                project with available funding, and develop construction
                documents thorough enough to reduce uncertainty — and
                change orders — once construction begins.
              </p>
            </div>
          </Container>
        </section>

        {/* HIGHER EDUCATION */}
        <section id="higher-ed" className="scroll-mt-[150px] border-t border-line py-[clamp(80px,12vh,140px)]">
          <Container>
            <SectorBanner
              tag="Institutional"
              title="Higher Education"
              image="/work/dutchess-community-college/hero-automotive.jpg"
              href="/work/dutchess-community-college"
            />

            <p className="mb-[clamp(50px,7vh,80px)] max-w-[30ch] text-[clamp(1.3rem,2.4vw,2rem)] font-medium leading-[1.4]">
              Colleges need facilities that support teaching, workforce
              development, and long-term campus planning — often while
              classes stay in session.
            </p>

            <div className="grid grid-cols-2 gap-[6vw] max900:grid-cols-1 max900:gap-11">
              <div>
                <div className="mb-6 border-b border-line pb-[14px] text-[1.4rem] font-medium">
                  Common Challenges
                </div>
                <ul className="list-none">
                  {[
                    "Aligning facilities with evolving academic and workforce programs",
                    "Phasing growth without disrupting an active campus",
                    "Coordinating multiple stakeholders and funding sources",
                    "Specialized spaces — labs, training, technical facilities",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3.5 border-b border-line py-[13px] text-[1.05rem]"
                    >
                      <span className="h-[6px] w-[6px] flex-none translate-y-[-2px] bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="mb-6 border-b border-line pb-[14px] text-[1.4rem] font-medium">
                  How We Help
                </div>
                <ul className="list-none">
                  {[
                    "Academic buildings",
                    "Workforce-training facilities",
                    "Master planning",
                    "Laboratory renovations",
                    "Campus improvements",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3.5 border-b border-line py-[13px] text-[1.05rem]"
                    >
                      <span className="flex-none font-bold text-accent">
                        →
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-[clamp(56px,8vh,90px)]">
              <div className="mb-[26px] text-[1.4rem] font-medium">
                Featured Work
              </div>
              <div className="grid grid-cols-3 gap-[18px] max900:grid-cols-2 max560:grid-cols-1">
                <ProjectCard
                  tag="Higher Education"
                  title="Dutchess Community College"
                  body="Planning and renovation strategies supporting workforce development and academic growth."
                  image="/work/dutchess-community-college/fullbleed-science-lab.jpg"
                  href="/work/dutchess-community-college"
                />
              </div>
              <Link
                href="/work"
                className="mt-7 inline-block border-b border-accent/50 pb-[3px] text-[0.74rem] font-bold uppercase tracking-[0.14em] text-accent"
              >
                View all higher-education work →
              </Link>
            </div>

            <div className="mt-[clamp(50px,7vh,80px)] max-w-[70ch] border-t-2 border-accent pt-[clamp(40px,5vh,56px)]">
              <div className="mb-4 text-[1.35rem] font-medium">
                Why colleges work with Paper Plane
              </div>
              <p className="text-[clamp(1.1rem,1.6vw,1.35rem)] leading-[1.6] text-[#2c2a27]">
                Colleges work with Paper Plane because we evaluate existing
                facilities honestly, plan improvements around an active
                campus, and coordinate the technical consultants and
                funding sources a phased project depends on.
              </p>
            </div>
          </Container>
        </section>

        {/* RELIGIOUS */}
        <section id="religious" className="scroll-mt-[150px] border-t border-line py-[clamp(80px,12vh,140px)]">
          <Container>
            <SectorBanner
              tag="Faith & Community"
              title="Religious"
              image="/work/alpha-omega-community-center/hero.jpg"
              href="/work/alpha-omega-community-center/index.html"
            />

            <p className="max-w-[30ch] text-[clamp(1.3rem,2.4vw,2rem)] font-medium leading-[1.4]">
              Places of worship serve generations. Church projects balance
              ministry, community, stewardship, and long-term planning —
              decisions a congregation lives with for decades.
            </p>
            <p className="mb-[clamp(50px,7vh,80px)] mt-5 max-w-[60ch] text-[1.05rem] leading-[1.65] text-muted">
              Throughout his professional career, our principal has helped
              congregations evaluate existing facilities, plan for growth,
              renovate worship spaces, and develop new campuses.
            </p>

            <div className="grid grid-cols-2 gap-[6vw] max900:grid-cols-1 max900:gap-11">
              <div>
                <div className="mb-6 border-b border-line pb-[14px] text-[1.4rem] font-medium">
                  Common Challenges
                </div>
                <ul className="list-none">
                  {[
                    "Balancing ministry needs against a responsible budget",
                    "Building for growth the congregation can't fully predict",
                    "Volunteer and committee decision-making",
                    "Agency approvals, life safety, and code for assembly spaces",
                    "Phasing so the congregation can keep gathering during work",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3.5 border-b border-line py-[13px] text-[1.05rem]"
                    >
                      <span className="h-[6px] w-[6px] flex-none translate-y-[-2px] bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="mb-6 border-b border-line pb-[14px] text-[1.4rem] font-medium">
                  How We Help
                </div>
                <ul className="list-none">
                  {[
                    "Feasibility studies & existing-building evaluations",
                    "New worship & assembly facilities",
                    "Additions & renovations",
                    "Approvals & life-safety coordination",
                    "Planning for phased, long-term growth",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3.5 border-b border-line py-[13px] text-[1.05rem]"
                    >
                      <span className="flex-none font-bold text-accent">
                        →
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-[clamp(56px,8vh,90px)]">
              <div className="mb-[26px] text-[1.4rem] font-medium">
                Featured Work
              </div>
              <div className="grid grid-cols-3 gap-[18px] max900:grid-cols-2 max560:grid-cols-1">
                <ProjectCard
                  tag="Religious"
                  title="Alpha & Omega Kingdom Center"
                  body="A completed worship and community facility serving a growing congregation."
                  status="Built"
                  image="/work/alpha-omega-community-center/hero.jpg"
                  href="/work/alpha-omega-community-center/index.html"
                />
                <ProjectCard
                  tag="Religious"
                  title="Mount Olive Baptist Church"
                  body="A new sanctuary addition currently under construction."
                  status="Under Construction"
                  image="/work/mount-olive-baptist-church/hero.jpg"
                  href="/work/mount-olive-baptist-church/index.html"
                />
                <ProjectCard
                  tag="Religious"
                  title="Gospel of the Kingdom"
                  body="An approved project preparing to move into construction."
                  status="In Design"
                  image="/work/gospel-of-the-kingdom/hero.jpg"
                  href="/work/gospel-of-the-kingdom/index.html"
                />
              </div>
              <Link
                href="/work"
                className="mt-7 inline-block border-b border-accent/50 pb-[3px] text-[0.74rem] font-bold uppercase tracking-[0.14em] text-accent"
              >
                View all religious work — built, in progress & feasibility →
              </Link>
              <p className="mt-5 text-muted">
                Churches completed, under construction, and in design —
                plus completed feasibility studies.
              </p>
            </div>

            <div className="mt-[clamp(50px,7vh,80px)] max-w-[70ch] border-t-2 border-accent pt-[clamp(40px,5vh,56px)]">
              <div className="mb-4 text-[1.35rem] font-medium">
                Why congregations work with Paper Plane
              </div>
              <p className="text-[clamp(1.1rem,1.6vw,1.35rem)] leading-[1.6] text-[#2c2a27]">
                Congregations work with Paper Plane because we respect both
                mission and budget — helping committees weigh options
                honestly, phase growth responsibly, and make decisions the
                congregation can live with for decades.
              </p>
            </div>
          </Container>
        </section>

        {/* COMMERCIAL */}
        <section id="commercial" className="scroll-mt-[150px] border-t border-line bg-soft py-[clamp(80px,12vh,140px)]">
          <Container>
            <SectorBanner
              tag="Private Development"
              title="Commercial"
              image="/work/affordable-mechanix/hero.jpg"
              href="/work/affordable-mechanix/index.html"
            />

            <p className="mb-[clamp(50px,7vh,80px)] max-w-[30ch] text-[clamp(1.3rem,2.4vw,2rem)] font-medium leading-[1.4]">
              Every business investment should serve the business itself —
              measured in speed to occupancy, cost control, and a space
              that works the day it opens.
            </p>

            <div className="grid grid-cols-2 gap-[6vw] max900:grid-cols-1 max900:gap-11">
              <div>
                <div className="mb-6 border-b border-line pb-[14px] text-[1.4rem] font-medium">
                  Common Challenges
                </div>
                <ul className="list-none">
                  {[
                    "Getting to occupancy on a schedule that protects revenue",
                    "Controlling cost from concept through construction",
                    "Balancing brand, function, and budget",
                    "Coordinating tenants, landlords, and jurisdictions",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3.5 border-b border-line py-[13px] text-[1.05rem]"
                    >
                      <span className="h-[6px] w-[6px] flex-none translate-y-[-2px] bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="mb-6 border-b border-line pb-[14px] text-[1.4rem] font-medium">
                  How We Help
                </div>
                <ul className="list-none">
                  {[
                    "Restaurants & hospitality",
                    "Office & workplace interiors",
                    "Retail",
                    "Daycare & childcare facilities",
                    "Mixed-use",
                    "Feasibility & existing-building evaluations",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3.5 border-b border-line py-[13px] text-[1.05rem]"
                    >
                      <span className="flex-none font-bold text-accent">
                        →
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-[clamp(56px,8vh,90px)]">
              <div className="mb-[26px] text-[1.4rem] font-medium">
                Featured Work
              </div>
              <div className="grid grid-cols-3 gap-[18px] max900:grid-cols-2 max560:grid-cols-1">
                <ProjectCard
                  tag="Commercial"
                  title="Alpha & Omega Family + Community Center"
                  body="A completed community center serving family and neighborhood programs."
                  status="Built"
                  image="/work/alpha-omega-community-center/hero.jpg"
                  href="/work/alpha-omega-community-center/index.html"
                />
              </div>
              <Link
                href="/work"
                className="mt-7 inline-block border-b border-accent/50 pb-[3px] text-[0.74rem] font-bold uppercase tracking-[0.14em] text-accent"
              >
                View all commercial work →
              </Link>
            </div>

            <div className="mt-[clamp(50px,7vh,80px)] max-w-[70ch] border-t-2 border-accent pt-[clamp(40px,5vh,56px)]">
              <div className="mb-4 text-[1.35rem] font-medium">
                Why owners work with Paper Plane
              </div>
              <p className="text-[clamp(1.1rem,1.6vw,1.35rem)] leading-[1.6] text-[#2c2a27]">
                Commercial owners work with Paper Plane because the same
                disciplined documentation that keeps school projects on
                budget keeps their projects moving — fewer surprises, fewer
                change orders, and a confident path from planning through
                construction.
              </p>
            </div>

            <div className="mt-[clamp(50px,7vh,80px)] border-t border-line pt-[clamp(36px,5vh,52px)]">
              <div className="mb-[22px] text-[1.25rem] font-medium">
                Representative Experience
              </div>
              <ul className="flex flex-wrap gap-[10px_12px]">
                {[
                  "Restaurants",
                  "Office Interiors",
                  "Retail",
                  "Daycare",
                  "Mixed-Use",
                  "Hospitality Renovations",
                ].map((item) => (
                  <li
                    key={item}
                    className="border border-line px-[18px] py-[10px] text-[0.95rem] tracking-[0.02em]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        {/* HEALTHCARE */}
        <section id="healthcare" className="scroll-mt-[150px] border-t border-line py-[clamp(80px,12vh,140px)]">
          <Container>
            <SectorBanner
              tag="Clinical & Care"
              title="Healthcare"
              image="/work/mount-sinai-108-delancey/hero.jpg"
              href="/work/mount-sinai-108-delancey/index.html"
            />

            <p className="max-w-[30ch] text-[clamp(1.3rem,2.4vw,2rem)] font-medium leading-[1.4]">
              Healthcare spaces carry a higher standard — patient
              experience, strict code and infection-control requirements,
              and the need to keep care running throughout construction.
            </p>
            <p className="mb-[clamp(50px,7vh,80px)] mt-5 max-w-[60ch] text-[1.05rem] leading-[1.65] text-muted">
              Our healthcare work includes completed clinical and facility
              projects for Mount Sinai in Manhattan.
            </p>

            <div className="grid grid-cols-2 gap-[6vw] max900:grid-cols-1 max900:gap-11">
              <div>
                <div className="mb-6 border-b border-line pb-[14px] text-[1.4rem] font-medium">
                  Common Challenges
                </div>
                <ul className="list-none">
                  {[
                    "Clinical, code, and infection-control requirements",
                    "Renovating within occupied, operating facilities",
                    "Multi-floor and cellar coordination in dense urban buildings",
                    "Patient and staff experience alongside technical demands",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3.5 border-b border-line py-[13px] text-[1.05rem]"
                    >
                      <span className="h-[6px] w-[6px] flex-none translate-y-[-2px] bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="mb-6 border-b border-line pb-[14px] text-[1.4rem] font-medium">
                  How We Help
                </div>
                <ul className="list-none">
                  {[
                    "Clinics & care facilities",
                    "Multi-floor fit-outs & renovations",
                    "Occupied-facility construction",
                    "Existing-building evaluations",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3.5 border-b border-line py-[13px] text-[1.05rem]"
                    >
                      <span className="flex-none font-bold text-accent">
                        →
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-[clamp(56px,8vh,90px)]">
              <div className="mb-[26px] text-[1.4rem] font-medium">
                Featured Work
              </div>
              <div className="grid grid-cols-3 gap-[18px] max900:grid-cols-2 max560:grid-cols-1">
                <ProjectCard
                  tag="Healthcare · Manhattan"
                  title="Mount Sinai — 104 Delancey"
                  body="A second-floor renovation for Mount Sinai in Lower Manhattan."
                  status="Built"
                  image="/work/mount-sinai-104-delancey/hero.jpg"
                  href="/work/mount-sinai-104-delancey/index.html"
                />
                <ProjectCard
                  tag="Healthcare · RFP Submission"
                  title="Community Health Clinic"
                  body="An RFP submission for a new community health clinic facility."
                  status="Proposal"
                  image="/work/community-health-clinic/hero.jpg"
                  href="/work/community-health-clinic/index.html"
                />
              </div>
              <Link
                href="/work"
                className="mt-7 inline-block border-b border-accent/50 pb-[3px] text-[0.74rem] font-bold uppercase tracking-[0.14em] text-accent"
              >
                View all healthcare work →
              </Link>
            </div>

            <div className="mt-[clamp(50px,7vh,80px)] max-w-[70ch] border-t-2 border-accent pt-[clamp(40px,5vh,56px)]">
              <div className="mb-4 text-[1.35rem] font-medium">
                Why healthcare clients work with Paper Plane
              </div>
              <p className="text-[clamp(1.1rem,1.6vw,1.35rem)] leading-[1.6] text-[#2c2a27]">
                Healthcare clients work with Paper Plane because we handle
                the technical demands — code, infection control,
                occupied-facility construction — without losing sight of
                the patients and staff who use the space every day.
              </p>
            </div>
          </Container>
        </section>

        {/* PUBLIC SECTOR */}
        <section id="public-sector" className="scroll-mt-[150px] border-t border-line py-[clamp(80px,12vh,140px)]">
          <Container>
            <SectorBanner
              tag="Government & Agencies"
              title="Public Sector"
              image="/work/mcminnville-city-hall/hero.jpg"
              href="/work/mcminnville-city-hall/index.html"
            />

            <p className="max-w-[30ch] text-[clamp(1.3rem,2.4vw,2rem)] font-medium leading-[1.4]">
              Public agencies answer to the people they serve. Their
              projects demand accountability, accessibility, and careful
              stewardship of public resources — the same responsibility
              that runs through all our work.
            </p>
            <p className="mb-[clamp(50px,7vh,80px)] mt-5 max-w-[60ch] text-[1.05rem] leading-[1.65] text-muted">
              Our work for public agencies includes transit and government
              facilities — from operational spaces that keep an agency
              running to the customer-facing areas the public uses every
              day.
            </p>

            <div className="grid grid-cols-2 gap-[6vw] max900:grid-cols-1 max900:gap-11">
              <div>
                <div className="mb-6 border-b border-line pb-[14px] text-[1.4rem] font-medium">
                  Common Challenges
                </div>
                <ul className="list-none">
                  {[
                    "Public budgets and transparent, accountable decisions",
                    "Keeping agencies operating during renovation",
                    "Accessibility and code for high-traffic public spaces",
                    "Coordination across agency stakeholders and approvals",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3.5 border-b border-line py-[13px] text-[1.05rem]"
                    >
                      <span className="h-[6px] w-[6px] flex-none translate-y-[-2px] bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="mb-6 border-b border-line pb-[14px] text-[1.4rem] font-medium">
                  How We Help
                </div>
                <ul className="list-none">
                  {[
                    "Transit & agency facilities",
                    "Operational & back-of-house renovations",
                    "Public-facing customer areas",
                    "Feasibility & existing-building evaluations",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3.5 border-b border-line py-[13px] text-[1.05rem]"
                    >
                      <span className="flex-none font-bold text-accent">
                        →
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-[clamp(56px,8vh,90px)]">
              <div className="mb-[26px] text-[1.4rem] font-medium">
                Featured Work
              </div>
              <div className="grid grid-cols-3 gap-[18px] max900:grid-cols-2 max560:grid-cols-1">
                <ProjectCard
                  tag="Transit · Jamaica, Queens"
                  title="MTA — Bus Operators' Facility"
                  body="A renovated second-floor facility where bus operators rest, eat, and prepare between shifts — office space, restrooms, and a kitchen area."
                  status="Built"
                  image="/work/mta-bus-operators-facility/hero.jpg"
                  href="/work/mta-bus-operators-facility/index.html"
                />
                <ProjectCard
                  tag="Government · Jamaica, Queens"
                  title="DMV — Customer Area Renovation"
                  body="Renovation of the public customer area serving daily visitors."
                  status="In Progress"
                  image="/work/dmv-customer-area/hero.jpg"
                  href="/work/dmv-customer-area/index.html"
                />
                <ProjectCard
                  tag="Civic · McMinnville"
                  title="McMinnville City Hall Modernization"
                  body="Modernization of an existing municipal building into a more welcoming, contemporary civic center."
                  status="Built"
                  image="/work/mcminnville-city-hall/hero.jpg"
                  href="/work/mcminnville-city-hall/index.html"
                />
              </div>
              <Link
                href="/work"
                className="mt-7 inline-block border-b border-accent/50 pb-[3px] text-[0.74rem] font-bold uppercase tracking-[0.14em] text-accent"
              >
                View all public-sector work →
              </Link>
            </div>

            <div className="mt-[clamp(50px,7vh,80px)] max-w-[70ch] border-t-2 border-accent pt-[clamp(40px,5vh,56px)]">
              <div className="mb-4 text-[1.35rem] font-medium">
                Why public agencies work with Paper Plane
              </div>
              <p className="text-[clamp(1.1rem,1.6vw,1.35rem)] leading-[1.6] text-[#2c2a27]">
                Public agencies work with Paper Plane because we respect
                the accountability their projects carry — keeping
                operations running through construction, meeting the codes
                that public spaces demand, and documenting decisions
                clearly enough to stand up to public scrutiny.
              </p>
            </div>
          </Container>
        </section>

        {/* CTA */}
        <section className="bg-ink py-[clamp(130px,20vh,230px)] text-center text-white">
          <Container>
            <h2 className="mx-auto max-w-[18ch] text-[clamp(2.8rem,7vw,6rem)] font-medium leading-[1] tracking-[-0.04em]">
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
