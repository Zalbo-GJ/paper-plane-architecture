import Container from "./Container";

const steps = [
  {
    title: "Listen",
    description: "Understand your goals before drawing solutions.",
  },
  {
    title: "Simplify",
    description: "Reduce uncertainty through planning and coordination.",
  },
  {
    title: "Lead",
    description: "Principal-led decisions throughout the project.",
  },
  {
    title: "Deliver",
    description: "Support construction with clarity and accountability.",
  },
];

export default function Process() {
  return (
    <section id="how-we-help" className="py-[140px]">
      <Container>
        <h2 className="m-0 mb-10 text-[clamp(2.8rem,6vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.05em]">
          How We Help
        </h2>

        <div>
          {steps.map((step, i) => (
            <div
              key={step.title}
              className={`grid grid-cols-[120px_1fr] border-t border-line py-[35px] ${
                i === steps.length - 1 ? "border-b" : ""
              }`}
            >
              <strong className="text-[0.9rem] text-muted">
                {String(i + 1).padStart(2, "0")}
              </strong>
              <div>
                <h3 className="text-[1.4rem] font-medium">{step.title}</h3>
                <p className="mt-2 max-w-[520px] text-[1.05rem] text-[#45433f]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
