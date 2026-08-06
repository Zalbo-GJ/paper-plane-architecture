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

type Status =
  | "Built"
  | "Under Construction"
  | "In Design"
  | "Feasibility"
  | "In Progress";

type WorkProject = {
  slug: string;
  sector: Sector;
  caption: string;
  title: string;
  status: Status;
  featured?: boolean;
  image?: string;
  placeholder: string;
};

const filters: { key: "featured" | "all" | Sector; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "all", label: "All Work" },
  { key: "k12", label: "K–12 Education" },
  { key: "higher-ed", label: "Higher Education" },
  { key: "religious", label: "Religious" },
  { key: "commercial", label: "Commercial" },
  { key: "healthcare", label: "Healthcare" },
  { key: "public-sector", label: "Public Sector" },
];

const projects: WorkProject[] = [
  {
    slug: "park-view-school",
    sector: "k12",
    caption: "K–12 · Complete Renovation",
    title: "Park View School",
    status: "Built",
    featured: true,
    placeholder: "Park View School — real image",
  },
  {
    slug: "trousdale-county-athletic-complex",
    sector: "k12",
    caption: "K–12 · Athletics",
    title: "Trousdale County Athletic Complex",
    status: "Built",
    image: "/work/trousdale-county-athletic-complex/fullbleed-entrance.jpg",
    placeholder: "Trousdale County Athletic Complex — real image",
  },
  {
    slug: "morgan-county-tennis",
    sector: "k12",
    caption: "K–12 · Athletics · Campus",
    title: "Morgan County Tennis Complex",
    status: "Built",
    placeholder: "Morgan County Tennis Complex — real image",
  },
  {
    slug: "dutchess-community-college",
    sector: "higher-ed",
    caption: "Higher Education",
    title: "Dutchess Community College",
    status: "Built",
    featured: true,
    placeholder: "Dutchess Community College — real image",
  },
  {
    slug: "church-1",
    sector: "religious",
    caption: "Religious",
    title: "[ Completed Church — Florida ]",
    status: "Built",
    featured: true,
    placeholder: "Completed church — real photograph",
  },
  {
    slug: "church-2",
    sector: "religious",
    caption: "Religious",
    title: "[ Completed Church — Florida ]",
    status: "Built",
    placeholder: "Completed church — real photograph",
  },
  {
    slug: "church-3",
    sector: "religious",
    caption: "Religious · Louisiana",
    title: "[ Church in Progress ]",
    status: "Under Construction",
    placeholder: "Church under construction — real image",
  },
  {
    slug: "church-4",
    sector: "religious",
    caption: "Religious · Louisiana",
    title: "[ Approved Church — SFM ]",
    status: "In Design",
    placeholder: "Approved church — rendering",
  },
  {
    slug: "church-5",
    sector: "religious",
    caption: "Religious · Brooklyn, NY",
    title: "[ Approved Church — Brooklyn ]",
    status: "In Design",
    placeholder: "Approved church — rendering",
  },
  {
    slug: "church-feasibility",
    sector: "religious",
    caption: "Religious · Feasibility",
    title: "[ Church Feasibility Studies ]",
    status: "Feasibility",
    placeholder: "Feasibility studies",
  },
  {
    slug: "commercial-1",
    sector: "commercial",
    caption: "Commercial",
    title: "[ Commercial Project ]",
    status: "Built",
    featured: true,
    placeholder: "Commercial project — real image",
  },
  {
    slug: "commercial-2",
    sector: "commercial",
    caption: "Commercial · Interiors",
    title: "[ Commercial Project ]",
    status: "Built",
    placeholder: "Commercial project — real image",
  },
  {
    slug: "mount-sinai-108-delancey",
    sector: "healthcare",
    caption: "Healthcare · Manhattan",
    title: "Mount Sinai Clinic — 108 Delancey",
    status: "Built",
    featured: true,
    placeholder: "Mount Sinai Clinic, 108 Delancey — real photograph",
  },
  {
    slug: "mount-sinai-104-delancey",
    sector: "healthcare",
    caption: "Healthcare · Manhattan",
    title: "Mount Sinai — 104 Delancey",
    status: "Built",
    placeholder: "Mount Sinai, 104 Delancey — real image",
  },
  {
    slug: "mta-bus-operators-facility",
    sector: "public-sector",
    caption: "Public Sector · Transit",
    title: "MTA — Bus Operators' Facility",
    status: "Built",
    featured: true,
    placeholder: "MTA Bus Operators' Facility — real photograph",
  },
  {
    slug: "dmv-customer-area",
    sector: "public-sector",
    caption: "Public Sector · Jamaica, Queens",
    title: "DMV — Customer Area Renovation",
    status: "In Progress",
    placeholder: "DMV Customer Area — real image",
  },
  {
    slug: "tn-government-feasibility",
    sector: "public-sector",
    caption: "Public Sector · Tennessee",
    title: "Government Feasibility Study",
    status: "Feasibility",
    placeholder: "Feasibility study",
  },
];

function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`absolute right-4 top-4 z-[3] px-[9px] py-[6px] text-[0.58rem] font-bold uppercase tracking-[0.14em] text-white ${
        status === "Built" ? "bg-accent" : "bg-black/60"
      }`}
    >
      {status}
    </span>
  );
}

function WorkCard({ project }: { project: WorkProject }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group relative block aspect-[4/3] overflow-hidden bg-[#111] text-white max900:aspect-[3/2]"
    >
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
          {project.placeholder}
        </div>
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_42%,rgba(0,0,0,.8))]" />
      <StatusBadge status={project.status} />
      <div className="absolute inset-x-[26px] bottom-6 z-[2]">
        <div className="mb-[10px] text-[0.66rem] font-bold uppercase tracking-[0.18em] text-white/85">
          {project.caption}
        </div>
        <h3 className="text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium leading-[1.02]">
          {project.title}
        </h3>
      </div>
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
      <div className="sticky top-0 z-30 border-y border-line bg-paper/90 backdrop-blur-md">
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
