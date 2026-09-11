"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "./Container";

type Sector =
  | "k12"
  | "higher-ed"
  | "religious"
  | "commercial"
  | "healthcare"
  | "public-sector";

type WorkProject = {
  slug: string;
  sector: Sector;
  caption: string;
  title: string;
  featured?: boolean;
  image?: string;
  staticHtml?: string;
};

const filters: { key: "featured" | "all" | Sector; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "all", label: "All Work" },
  { key: "k12", label: "K–12 Education" },
  { key: "higher-ed", label: "Higher Education" },
  { key: "healthcare", label: "Healthcare" },
  { key: "commercial", label: "Commercial" },
  { key: "religious", label: "Religious" },
  { key: "public-sector", label: "Public Sector" },
];

const projects: WorkProject[] = [
  {
    slug: "park-view-school",
    sector: "k12",
    caption: "K–12 · Complete Renovation",
    title: "Park View School",
    featured: true,
    image: "/park.jpeg",
  },
  {
    slug: "trousdale-county-athletic-complex",
    sector: "k12",
    caption: "K–12 · Athletics",
    title: "Trousdale County Athletic Complex",
    image: "/work2.jpeg",
  },
  {
    slug: "morgan-county-tennis",
    sector: "k12",
    caption: "K–12 · Athletics · Campus",
    title: "Morgan County Tennis Complex",
    image: "/work/morgan-county-tennis/hero.jpg",
    staticHtml: "/work/morgan-county-tennis/index.html",
  },
  {
    slug: "morgan-county-track-field",
    sector: "k12",
    caption: "K–12 · Athletics",
    title: "Morgan County High School Track & Field",
    image: "/work/morgan-county-track-field/hero.jpg",
    staticHtml: "/work/morgan-county-track-field/index.html",
  },
  {
    slug: "trousdale-county-elementary",
    sector: "k12",
    caption: "K–12 · Roof Replacement",
    title: "Trousdale County Elementary School",
    image: "/work/trousdale-county-elementary/hero.jpg",
    staticHtml: "/work/trousdale-county-elementary/index.html",
  },
  {
    slug: "charter-campus",
    sector: "k12",
    caption: "K–12 · Master Planning",
    title: "Charter Middle & High School Campus",
    image: "/work/charter-campus/hero.jpg",
    staticHtml: "/work/charter-campus/index.html",
  },
  {
    slug: "ezel-roof-replacement",
    sector: "k12",
    caption: "K–12 · Capital Improvement",
    title: "Ezel Elementary School Roof Replacement",
    image: "/work/ezel-roof-replacement/hero.jpg",
    staticHtml: "/work/ezel-roof-replacement/index.html",
  },
  {
    slug: "school-restroom-modernization",
    sector: "k12",
    caption: "K–12 · Modernization",
    title: "School Restroom Modernization",
    image: "/work/school-restroom-modernization/hero.jpg",
    staticHtml: "/work/school-restroom-modernization/index.html",
  },
  {
    slug: "schs-athletic-performance-center",
    sector: "k12",
    caption: "K–12 · Athletics",
    title: "Stewarts Creek Athletic Performance Center",
    image: "/work/schs-athletic-performance-center/hero.jpg",
    staticHtml: "/work/schs-athletic-performance-center/index.html",
  },
  {
    slug: "dutchess-community-college",
    sector: "higher-ed",
    caption: "Higher Education",
    title: "Dutchess Community College",
    image: "/work/dutchess-community-college/hero-automotive.jpg",
    featured: true,
  },
  {
    slug: "mount-sinai-108-delancey",
    sector: "healthcare",
    caption: "Healthcare · Manhattan",
    title: "Mount Sinai Clinic — 108 Delancey",
    image: "/work/mount-sinai-108-delancey/hero.jpg",
    staticHtml: "/work/mount-sinai-108-delancey/index.html",
    featured: true,
  },
  {
    slug: "mount-sinai-104-delancey",
    sector: "healthcare",
    caption: "Healthcare · Manhattan",
    title: "Mount Sinai — 104 Delancey",
    image: "/work/mount-sinai-104-delancey/hero.jpg",
    staticHtml: "/work/mount-sinai-104-delancey/index.html",
  },
  {
    slug: "community-health-clinic",
    sector: "healthcare",
    caption: "Healthcare · RFP Submission",
    title: "Community Health Clinic",
    image: "/work/community-health-clinic/hero.jpg",
    staticHtml: "/work/community-health-clinic/index.html",
  },
  {
    slug: "alpha-omega-community-center",
    sector: "commercial",
    caption: "Commercial · Community Center",
    title: "Alpha & Omega Family + Community Center",
    image: "/work/alpha-omega-community-center/hero.jpg",
    staticHtml: "/work/alpha-omega-community-center/index.html",
    featured: true,
  },
  {
    slug: "avo-taco",
    sector: "commercial",
    caption: "Commercial · Hospitality",
    title: "AVO TACO",
    image: "/work/avo-taco/hero.jpg",
    staticHtml: "/work/avo-taco/index.html",
  },
  {
    slug: "shining-smiles-day-care",
    sector: "commercial",
    caption: "Commercial · Childcare",
    title: "Shining Smiles Day Care Expansion",
    image: "/work/shining-smiles-day-care/hero.jpg",
    staticHtml: "/work/shining-smiles-day-care/index.html",
  },
  {
    slug: "bon-bon",
    sector: "commercial",
    caption: "Commercial · Retail + Logistics",
    title: "Bon Bon",
    image: "/work/bon-bon/hero.jpg",
    staticHtml: "/work/bon-bon/index.html",
  },
  {
    slug: "affordable-mechanix",
    sector: "commercial",
    caption: "Commercial · Automotive Service",
    title: "Affordable Mechanix",
    image: "/work/affordable-mechanix/hero.jpg",
    staticHtml: "/work/affordable-mechanix/index.html",
  },
  {
    slug: "wish-on-a-star",
    sector: "commercial",
    caption: "Commercial · Early Learning + Childcare",
    title: "Wish on a Star Daycare",
    image: "/work/wish-on-a-star/hero.jpg",
    staticHtml: "/work/wish-on-a-star/index.html",
  },
  {
    slug: "kaya-bliss-dispensary",
    sector: "commercial",
    caption: "Commercial · Retail",
    title: "Kaya Bliss Dispensary",
    image: "/work/kaya-bliss-dispensary/hero.jpg",
    staticHtml: "/work/kaya-bliss-dispensary/index.html",
  },
  {
    slug: "egeo-restaurant",
    sector: "commercial",
    caption: "Commercial · Hospitality",
    title: "Egeo Restaurant",
    image: "/work/egeo-restaurant/hero.jpg",
    staticHtml: "/work/egeo-restaurant/index.html",
  },
  {
    slug: "manhattan-jazz-bar",
    sector: "commercial",
    caption: "Commercial · Hospitality",
    title: "Manhattan Jazz Bar",
    image: "/work/manhattan-jazz-bar/hero.jpg",
    staticHtml: "/work/manhattan-jazz-bar/index.html",
  },
  {
    slug: "slappin-chick",
    sector: "commercial",
    caption: "Commercial · Hospitality",
    title: "Slappin Chick",
    image: "/work/slappin-chick/hero.jpg",
    staticHtml: "/work/slappin-chick/index.html",
  },
  {
    slug: "brooklyn-early-childhood-center",
    sector: "commercial",
    caption: "Commercial · Early Childhood Education",
    title: "Brooklyn Early Childhood Center",
    image: "/work/brooklyn-early-childhood-center/hero.jpg",
    staticHtml: "/work/brooklyn-early-childhood-center/index.html",
  },
  {
    slug: "queens-early-childhood-center",
    sector: "commercial",
    caption: "Commercial · Early Childhood Education",
    title: "Queens Early Childhood Center",
    image: "/work/queens-early-childhood-center/hero.jpg",
    staticHtml: "/work/queens-early-childhood-center/index.html",
  },
  {
    slug: "74-unit-apartment-community",
    sector: "commercial",
    caption: "Commercial · Residential Development",
    title: "74-Unit Apartment Community",
    image: "/work/74-unit-apartment-community/hero.jpg",
    staticHtml: "/work/74-unit-apartment-community/index.html",
  },
  {
    slug: "van-siclen-avenue",
    sector: "commercial",
    caption: "Commercial · Residential Development",
    title: "146A Van Siclen Avenue",
    image: "/work/van-siclen-avenue/hero.jpg",
    staticHtml: "/work/van-siclen-avenue/index.html",
  },
  {
    slug: "restaurant-renovation",
    sector: "commercial",
    caption: "Commercial · Hospitality",
    title: "Restaurant Renovation",
    image: "/work/restaurant-renovation/hero.jpg",
    staticHtml: "/work/restaurant-renovation/index.html",
  },
  {
    slug: "tronewood-street",
    sector: "commercial",
    caption: "Commercial · Residential Development",
    title: "Tronewood Street",
    image: "/work/tronewood-street/hero.jpg",
    staticHtml: "/work/tronewood-street/index.html",
  },
  {
    slug: "superior-commons",
    sector: "commercial",
    caption: "Commercial · Mixed-Use Community Development",
    title: "Superior Commons",
    image: "/work/superior-commons/hero.jpg",
    staticHtml: "/work/superior-commons/index.html",
  },
  {
    slug: "roadhouse-prime",
    sector: "commercial",
    caption: "Commercial · Hospitality",
    title: "Roadhouse Prime",
    image: "/work/roadhouse-prime/hero.jpg",
    staticHtml: "/work/roadhouse-prime/index.html",
  },
  {
    slug: "atwell-suites-dallas",
    sector: "commercial",
    caption: "Commercial · Hospitality",
    title: "Atwell Suites — Dallas",
    image: "/work/atwell-suites-dallas/hero.jpg",
    staticHtml: "/work/atwell-suites-dallas/index.html",
  },
  {
    slug: "hotel-portfolio",
    sector: "commercial",
    caption: "Commercial · Hospitality Portfolio",
    title: "Multi-Hotel Development Program",
    image: "/work/hotel-portfolio/hero.jpg",
    staticHtml: "/work/hotel-portfolio/index.html",
  },
  {
    slug: "la-quinta-missouri",
    sector: "commercial",
    caption: "Commercial · Hospitality Renovation",
    title: "La Quinta Hotel Renovation",
    image: "/work/la-quinta-missouri/hero.jpg",
    staticHtml: "/work/la-quinta-missouri/index.html",
  },
  {
    slug: "home2-suites-independence",
    sector: "commercial",
    caption: "Commercial · Hospitality",
    title: "Home2 Suites by Hilton — Independence, MI",
    image: "/work/home2-suites-independence/hero.jpg",
    staticHtml: "/work/home2-suites-independence/index.html",
  },
  {
    slug: "barnes-chapel",
    sector: "commercial",
    caption: "Commercial · Funeral Home",
    title: "Barnes Chapel & Mortuary Services",
    image: "/work/barnes-chapel/hero.jpg",
    staticHtml: "/work/barnes-chapel/index.html",
  },
  {
    slug: "blalock-beauty-college",
    sector: "commercial",
    caption: "Commercial · Academic + Professional Training",
    title: "Blalock Beauty College",
    image: "/work/blalock-beauty-college/hero.jpg",
    staticHtml: "/work/blalock-beauty-college/index.html",
  },
  {
    slug: "first-church-of-latter-rain",
    sector: "commercial",
    caption: "Commercial · Renovation + Expansion",
    title: "First Church of Latter Rain",
    image: "/work/first-church-of-latter-rain/hero.jpg",
    staticHtml: "/work/first-church-of-latter-rain/index.html",
  },
  {
    slug: "panatha-usa-sports-complex",
    sector: "commercial",
    caption: "Commercial · Sports + Recreation",
    title: "Panatha USA Sports Complex",
    image: "/work/panatha-usa-sports-complex/hero.jpg",
    staticHtml: "/work/panatha-usa-sports-complex/index.html",
  },
  {
    slug: "multifamily-rezoning",
    sector: "commercial",
    caption: "Commercial · Residential Rezoning",
    title: "Multifamily Rezoning",
    image: "/work/multifamily-rezoning/hero.jpg",
    staticHtml: "/work/multifamily-rezoning/index.html",
  },
  {
    slug: "shreveport-residential-community",
    sector: "commercial",
    caption: "Commercial · Residential Rezoning",
    title: "Shreveport Residential Community",
    image: "/work/shreveport-residential-community/hero.jpg",
    staticHtml: "/work/shreveport-residential-community/index.html",
  },
  {
    slug: "houston-section-8-development",
    sector: "commercial",
    caption: "Commercial · Affordable Housing",
    title: "Houston Section 8 Residential Development",
    image: "/work/houston-section-8-development/hero.jpg",
    staticHtml: "/work/houston-section-8-development/index.html",
  },
  {
    slug: "dayton-residential-community",
    sector: "commercial",
    caption: "Commercial · Residential Development",
    title: "Dayton Residential Community",
    image: "/work/dayton-residential-community/hero.jpg",
    staticHtml: "/work/dayton-residential-community/index.html",
  },
  {
    slug: "canine-wellness-recovery-center",
    sector: "commercial",
    caption: "Commercial · Specialty Care",
    title: "Canine Wellness + Recovery Center",
    image: "/work/canine-wellness-recovery-center/hero.jpg",
    staticHtml: "/work/canine-wellness-recovery-center/index.html",
  },
  {
    slug: "mixed-use-retail-development",
    sector: "commercial",
    caption: "Commercial · Retail",
    title: "Mixed-Use Retail Development",
    image: "/work/mixed-use-retail-development/hero.jpg",
    staticHtml: "/work/mixed-use-retail-development/index.html",
  },
  {
    slug: "alpha-omega-kingdom-center",
    sector: "religious",
    caption: "Religious · Worship + Community Center",
    title: "Alpha & Omega Kingdom Center",
    image: "/work/alpha-omega-community-center/hero.jpg",
    staticHtml: "/work/alpha-omega-community-center/index.html",
  },
  {
    slug: "latter-rain-expansion",
    sector: "religious",
    caption: "Religious · Mixed-Use Church + Community Building",
    title: "First Church of Latter Rain — Expansion",
    image: "/work/latter-rain-expansion/hero.jpg",
    staticHtml: "/work/latter-rain-expansion/index.html",
  },
  {
    slug: "mount-olive-baptist-church",
    sector: "religious",
    caption: "Religious · New Sanctuary",
    title: "Mount Olive Baptist Church",
    image: "/work/mount-olive-baptist-church/hero.jpg",
    staticHtml: "/work/mount-olive-baptist-church/index.html",
  },
  {
    slug: "gospel-of-the-kingdom",
    sector: "religious",
    caption: "Religious · Ecclesiastical",
    title: "Gospel of the Kingdom",
    image: "/work/gospel-of-the-kingdom/hero.jpg",
    staticHtml: "/work/gospel-of-the-kingdom/index.html",
  },
  {
    slug: "mount-olives-church",
    sector: "religious",
    caption: "Religious · Ecclesiastical",
    title: "Mount Olives Church of God",
    image: "/work/mount-olives-church/hero.jpg",
    staticHtml: "/work/mount-olives-church/index.html",
  },
  {
    slug: "hollywood-baptist-church",
    sector: "religious",
    caption: "Religious · Schematic Design",
    title: "Hollywood Baptist Church",
    image: "/work/hollywood-baptist-church/hero.jpg",
    staticHtml: "/work/hollywood-baptist-church/index.html",
  },
  {
    slug: "new-testament-baptist-church",
    sector: "religious",
    caption: "Religious · Ecclesiastical + Education + Community",
    title: "New Testament Baptist Church",
    image: "/work/new-testament-baptist-church/hero.jpg",
    staticHtml: "/work/new-testament-baptist-church/index.html",
  },
  {
    slug: "nondenominational-house-of-worship",
    sector: "religious",
    caption: "Religious · Principal Experience",
    title: "Nondenominational House of Worship",
    image: "/work/nondenominational-house-of-worship/hero.jpg",
    staticHtml: "/work/nondenominational-house-of-worship/index.html",
  },
  {
    slug: "church-multipurpose-facility",
    sector: "religious",
    caption: "Religious · Multipurpose Facility",
    title: "Church Multipurpose Facility",
    image: "/work/church-multipurpose-facility/hero.jpg",
    staticHtml: "/work/church-multipurpose-facility/index.html",
  },
  {
    slug: "church-1",
    sector: "religious",
    caption: "Religious",
    title: "[ Completed Church — Florida ]",
    featured: true,
  },
  {
    slug: "church-2",
    sector: "religious",
    caption: "Religious",
    title: "[ Completed Church — Florida ]",
  },
  {
    slug: "church-3",
    sector: "religious",
    caption: "Religious · Louisiana",
    title: "[ Church in Progress ]",
  },
  {
    slug: "church-4",
    sector: "religious",
    caption: "Religious · Louisiana",
    title: "[ Approved Church — SFM ]",
  },
  {
    slug: "church-5",
    sector: "religious",
    caption: "Religious · Brooklyn, NY",
    title: "[ Approved Church — Brooklyn ]",
  },
  {
    slug: "church-feasibility",
    sector: "religious",
    caption: "Religious · Feasibility",
    title: "[ Church Feasibility Studies ]",
  },
  {
    slug: "mt-carmel-ministries",
    sector: "religious",
    caption: "Religious",
    title: "Mt. Carmel Ministries",
    image: "/work/mt-carmel-ministries/hero.jpg",
    staticHtml: "/work/mt-carmel-ministries/index.html",
  },
  {
    slug: "mcminnville-city-hall",
    sector: "public-sector",
    caption: "Public Sector · Civic Modernization",
    title: "McMinnville City Hall Modernization",
    image: "/work/mcminnville-city-hall/hero.jpg",
    staticHtml: "/work/mcminnville-city-hall/index.html",
    featured: true,
  },
  {
    slug: "mta-bus-operators-facility",
    sector: "public-sector",
    caption: "Public Sector · Transit",
    title: "MTA — Bus Operators' Facility",
    image: "/work/mta-bus-operators-facility/hero.jpg",
    staticHtml: "/work/mta-bus-operators-facility/index.html",
  },
  {
    slug: "dmv-customer-area",
    sector: "public-sector",
    caption: "Public Sector · Jamaica, Queens",
    title: "DMV — Customer Area Renovation",
    image: "/work/dmv-customer-area/hero.jpg",
    staticHtml: "/work/dmv-customer-area/index.html",
  },
];

function WorkCard({ project }: { project: WorkProject }) {
  const className =
    "group relative block aspect-[4/3] overflow-hidden bg-[#111] text-white max900:aspect-[3/2]";

  const content = (
    <>
      {project.image ? (
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 700px) 100vw, 50vw"
          className="scale-[1.02] object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.08]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(135deg,#242424,#101010)] px-[26px] text-center text-[0.74rem] uppercase leading-[1.9] tracking-[0.1em] text-[#777]">
          {project.title}
        </div>
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_42%,rgba(0,0,0,.8))]" />
      <div className="absolute inset-x-[26px] bottom-6 z-[2]">
        <div className="mb-[10px] text-[0.66rem] font-bold uppercase tracking-[0.18em] text-white/85">
          {project.caption}
        </div>
        <h3 className="text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium leading-[1.02]">
          {project.title}
        </h3>
      </div>
    </>
  );

  if (project.staticHtml) {
    return (
      <a href={project.staticHtml} className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link href={`/work/${project.slug}`} className={className}>
      {content}
    </Link>
  );
}

export default function WorkGrid() {
  const [active, setActive] = useState<"featured" | "all" | Sector>(
    "featured"
  );

  const visible = projects.filter((p) => {
    if (active === "all") return true;
    if (active === "featured") return p.featured;
    return p.sector === active;
  });

  return (
    <>
      <div className="sticky top-[92px] z-30 border-y border-line bg-paper/90 backdrop-blur-md">
        <Container className="flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setActive(f.key)}
              className={`whitespace-nowrap border-b-2 px-5 pb-[17px] pt-[19px] text-[0.72rem] font-bold uppercase tracking-[0.13em] transition-colors duration-300 ${
                active === f.key
                  ? "border-accent text-accent"
                  : "border-transparent text-muted hover:border-accent hover:text-accent"
              }`}
            >
              {f.label}
            </button>
          ))}
        </Container>
      </div>

      <section className="py-[clamp(60px,9vh,110px)] pb-[clamp(90px,12vh,150px)]">
        <Container>
          <div className="grid grid-cols-2 gap-[22px] max900:grid-cols-1">
            {visible.map((project) => (
              <WorkCard key={project.slug} project={project} />
            ))}
          </div>
          {visible.length === 0 && (
            <p className="py-10 text-[1.05rem] text-muted">
              More projects in this category are being added as photography
              is completed.
            </p>
          )}
        </Container>
      </section>
    </>
  );
}
