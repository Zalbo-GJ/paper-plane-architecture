import Image from "next/image";
import Link from "next/link";
import Container from "./Container";
import Button from "./Button";
import { projects, type Project } from "@/lib/projects";

function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <Link
      href="#"
      className={`group relative block overflow-hidden bg-[#ddd] text-white ${
        large ? "min-h-[860px]" : "min-h-[420px]"
      } max900:min-h-[610px] max560:min-h-[470px]`}
    >
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        sizes={large ? "(max-width: 900px) 100vw, 65vw" : "(max-width: 900px) 100vw, 35vw"}
        className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.035]"
      />
      <div className="absolute inset-0 flex items-end bg-[linear-gradient(180deg,transparent_45%,rgba(0,0,0,0.72))] p-7">
        <div className="flex w-full items-end justify-between gap-5 max560:block">
          <h3 className="m-0 max-w-[520px] text-[clamp(1.7rem,3vw,3.4rem)] font-medium leading-[0.98] tracking-[-0.04em]">
            {project.title}
          </h3>
          <span className="text-[0.75rem] font-bold uppercase tracking-[0.11em] max560:mt-3 max560:block">
            {project.sector}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function Projects() {
  const [large, ...rest] = projects;

  return (
    <section id="projects" className="pb-[140px]">
      <Container>
        <div className="mb-[42px] flex items-end justify-between gap-[30px] max560:flex-col max560:items-start">
          <div>
            <h2 className="m-0 text-[clamp(2.5rem,6vw,6rem)] font-medium leading-[0.95] tracking-[-0.06em]">
              Projects with purpose.
            </h2>
          </div>
          <Button href="#">View all projects →</Button>
        </div>

        <div className="grid grid-cols-[1.3fr_0.7fr] gap-[18px] max900:grid-cols-1">
          <ProjectCard project={large} large />
          <div className="grid gap-[18px]">
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
