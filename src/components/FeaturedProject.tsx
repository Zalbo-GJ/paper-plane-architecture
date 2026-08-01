import Image from "next/image";
import Container from "./Container";

const story = [
  {
    heading: "The Challenge",
    body: "Transform a school originally built in the 1950s and expanded in the 1980s into a modern elementary school that felt like one cohesive campus—all within a fixed budget and a strict schedule for the 2026 school opening.",
  },
  {
    heading: "The Decision",
    body: "Completely renovate the existing facility while balancing design, budget, constructability, and life safety. Through thoughtful planning and creative problem-solving, the project achieved the district's goals while maintaining both the construction schedule and the available budget.",
  },
  {
    heading: "The Outcome",
    body: "A modern elementary school where multiple generations of construction now read as one cohesive campus—delivered on time, within budget, and ready to welcome students for the 2026 school year.",
    outcome: "Complete Renovation",
  },
];

export default function FeaturedProject() {
  return (
    <section id="work" className="bg-ink py-[160px] text-white">
      <Container>
        <div className="mb-11 grid grid-cols-[0.9fr_1.1fr] items-end gap-[7vw] max900:grid-cols-1 max900:gap-6">
          <div>
            <span className="text-[0.75rem] font-bold uppercase tracking-[0.11em] text-white/60">
              Featured K-12 Work
            </span>
            <h2 className="m-0 mt-3 text-[clamp(2.8rem,6vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.05em]">
              Park View
              <br />
              School
            </h2>
          </div>
          <p className="m-0 text-[1.18rem] leading-[1.75] text-white/80">
            A completed school improvement that strengthens arrival, reinforces
            campus identity, and creates a more welcoming experience for
            students, staff, and families.
          </p>
        </div>

        <div className="relative h-[64vh] w-full overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2200&q=80"
            alt="Park View School exterior"
            fill
            sizes="60vw"
            className="object-cover"
          />
        </div>

        <div className="mt-12 grid grid-cols-3 gap-[46px] max900:grid-cols-1">
          {story.map((item) => (
            <div key={item.heading} className="border-t border-white/25 pt-6">
              {item.outcome && (
                <span className="mb-3 block text-[2.6rem] font-medium leading-none">
                  {item.outcome}
                </span>
              )}
              <h3 className="mb-3 text-[1.35rem] font-medium">
                {item.heading}
              </h3>
              <p className="m-0 text-[1.05rem] leading-[1.7] text-white/80">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
