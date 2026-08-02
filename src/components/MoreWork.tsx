import Image from "next/image";
import Link from "next/link";
import Container from "./Container";

type WorkItem = {
  slug: string;
  title: string;
  sector: string;
  description: string;
  image: string;
};

const moreWork: WorkItem[] = [
  {
    slug: "trousdale-county-athletic-complex",
    title: "Trousdale County Athletic Complex",
    sector: "K-12 Athletics",
    description:
      "New construction serving students, coaches, and community athletics.",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2200&q=80",
  },
  {
    slug: "dutchess-community-college",
    title: "Dutchess Community College",
    sector: "Higher Education",
    description: "Academic planning and workforce-training expansion.",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2200&q=80",
  },
];

function WorkCard({ item }: { item: WorkItem }) {
  return (
    <Link
      href="#"
      className="group relative block h-[64vh] min-h-[420px] overflow-hidden bg-[#111] text-white max900:h-[52vh]"
    >
      <Image
        src={item.image}
        alt={item.title}
        fill
        sizes="(max-width: 900px) 100vw, 50vw"
        className="scale-[1.02] object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.08]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(0,0,0,0.78))]" />
      <div className="absolute inset-x-[30px] bottom-7 z-[2]">
        <span className="mb-[10px] block text-[0.68rem] font-bold uppercase tracking-[0.2em] text-accent">
          {item.sector}
        </span>
        <h3 className="text-[clamp(1.7rem,2.6vw,2.6rem)] font-medium leading-none">
          {item.title}
        </h3>
        <p className="mt-2 max-h-0 overflow-hidden text-[0.92rem] text-[#dcdcdc] opacity-0 transition-[max-height,opacity] duration-500 ease-out group-hover:max-h-[60px] group-hover:opacity-100 max900:max-h-[60px] max900:opacity-100">
          {item.description}
        </p>
      </div>
    </Link>
  );
}

export default function MoreWork() {
  return (
    <section className="bg-paper py-[140px]">
      <Container>
        <div className="mb-[52px] max-w-[60ch]">
          <h2 className="m-0 text-[clamp(2.6rem,6vw,5rem)] font-medium leading-[0.95] tracking-[-0.055em]">
            More work that matters.
          </h2>
          <p className="mt-[22px] max-w-[52ch] text-[1.12rem] leading-[1.7] text-muted">
            Selected education projects spanning K-12 athletics, campus
            improvement, higher-education planning, and workforce training.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-[18px] max900:grid-cols-1">
          <WorkCard item={moreWork[0]} />
          <WorkCard item={moreWork[1]} />
        </div>
      </Container>
    </section>
  );
}
