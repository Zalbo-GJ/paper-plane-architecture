import Image from "next/image";
import Container from "./Container";

export default function FeaturedProject() {
  return (
    <section id="work" className="bg-ink py-[120px] text-white">
      <Container>
        <h2 className="m-0 text-[clamp(2.8rem,6vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.05em]">
          Morgan County Tennis Complex
        </h2>

        <div className="relative my-10 h-[70vh] w-full overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2200&q=80"
            alt="Morgan County Tennis Complex"
            fill
            sizes="100vw"
            className="object-cover"
            priority
            unoptimized
          />
        </div>

        <div className="grid grid-cols-2 gap-[60px] max900:grid-cols-1">
          <div>
            <h3 className="mb-5 text-[1.8rem] font-medium">The Challenge</h3>
            <p className="m-0 text-[1.1rem] text-white/80">
              The district needed a modern athletic facility while carefully
              managing public funding and long-term maintenance.
            </p>
          </div>
          <div>
            <h3 className="mb-5 text-[1.8rem] font-medium">Our Role</h3>
            <p className="m-0 text-[1.1rem] text-white/80">
              Paper Plane guided planning, consultant coordination, permitting,
              and construction strategy to help the project move forward with
              confidence.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
