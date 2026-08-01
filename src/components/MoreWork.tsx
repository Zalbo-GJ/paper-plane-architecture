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
    image: "/assets/trousdale-support.png",
  },
  {
    slug: "dutchess-community-college",
    title: "Dutchess Community College",
    sector: "Higher Education",
    description: "Academic planning and workforce-training expansion.",
    image: "/assets/dutchess.png",
  },
];

function WorkCard({
  item,
  large = false,
}: {
  item: WorkItem;
  large?: boolean;
}) {
  return (
    <Link
      href="#"
      className={`group relative block overflow-hidden bg-ink text-white ${
        large ? "min-h-[520px]" : "min-h-[420px]"
      } max900:min-h-[390px]`}
    >
      <Image
        src={item.image}
        alt={item.title}
        fill
        sizes={
          large
            ? "(max-width: 900px) 100vw, 55vw"
            : "(max-width: 900px) 100vw, 45vw"
        }
        className="object-cover transition-transform duration-[800ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.025]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,0,0,0.76))]" />
      <div className="absolute inset-x-0 bottom-0 z-[1] p-7">
        <span className="text-[0.75rem] font-bold uppercase tracking-[0.11em]">
          {item.sector}
        </span>
        <h3 className="mt-[6px] text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1]">
          {item.title}
        </h3>
        <p className="mt-[6px] max-w-[420px] text-[0.95rem] text-white/80">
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
        <div className="mb-[50px] flex items-end justify-between gap-[50px] max900:flex-col max900:items-start">
          <h2 className="m-0 text-[clamp(2.8rem,6vw,6rem)] font-medium leading-[0.95] tracking-[-0.055em]">
            More work that matters.
          </h2>
          <p className="max-w-[620px] text-[1.08rem] leading-[1.7] text-muted">
            Selected education projects spanning K-12 athletics, campus
            improvement, higher-education planning, and workforce training.
          </p>
        </div>

        <div className="grid grid-cols-[1.1fr_0.9fr] gap-[22px] max900:grid-cols-1">
          <WorkCard item={moreWork[0]} large />
          <WorkCard item={moreWork[1]} />
        </div>
      </Container>
    </section>
  );
}
