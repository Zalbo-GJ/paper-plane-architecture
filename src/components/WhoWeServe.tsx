import Container from "./Container";

const sectors = [
  {
    name: "K–12 Education",
    description:
      "Schools, occupied renovations, athletics, roofs, additions, and campus improvements.",
  },
  {
    name: "Higher Education",
    description:
      "Academic programs, workforce training, laboratories, and phased campus growth.",
  },
  {
    name: "Healthcare",
    description:
      "Clinics and care facilities, multi-floor fit-outs, and occupied-facility renovations.",
  },
  {
    name: "Religious",
    description:
      "Churches and worship facilities — new campuses, renovations, and feasibility studies.",
  },
  {
    name: "Commercial",
    description:
      "Restaurants, offices, retail, daycare, hospitality, and mixed-use.",
  },
  {
    name: "Public Sector",
    description:
      "Transit and government facilities, agency renovations, and feasibility studies.",
  },
];

export default function WhoWeServe() {
  return (
    <section id="sectors" className="bg-soft py-[135px]">
      <Container>
        <div className="mb-[56px] max-w-[60ch]">
          <h2 className="m-0 text-[clamp(2.6rem,6vw,5rem)] font-medium leading-[0.95] tracking-[-0.055em]">
            Who we serve.
          </h2>
          <p className="mt-[22px] max-w-[52ch] text-[1.12rem] leading-[1.7] text-muted">
            We work with institutions and owners whose facilities must serve
            people reliably, responsibly, and for the long term.
          </p>
        </div>

        <div className="border-t border-line">
          {sectors.map((sector) => (
            <div
              key={sector.name}
              className="group grid grid-cols-[auto_1fr] items-baseline gap-[5vw] border-b border-line py-[clamp(26px,4vh,44px)] transition-[padding-left] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:pl-6 max900:grid-cols-1 max900:gap-3"
            >
              <div className="text-[clamp(2.2rem,6vw,4.6rem)] font-medium leading-none tracking-[-0.03em] transition-colors duration-300 group-hover:text-accent">
                {sector.name}
              </div>
              <p className="max-w-[34ch] justify-self-end text-right text-[1rem] leading-[1.6] text-muted max900:max-w-none max900:justify-self-start max900:text-left">
                {sector.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
