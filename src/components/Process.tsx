import Container from "./Container";

const steps = [
  {
    title: "Define the Project",
    description:
      "Understand the educational mission, users, existing conditions, funding, schedule, public approvals, and the questions that must be answered first.",
  },
  {
    title: "Plan Before Designing",
    description:
      "Test options, phasing, scope, budget, and occupied-building constraints before more money is committed.",
  },
  {
    title: "Navigate Approvals",
    description:
      "Coordinate code, agency review, education-facilities requirements, funding documentation, bidding, and the approvals required to move forward.",
  },
  {
    title: "Stay Through Construction",
    description:
      "Remain involved through submittals, questions, site observations, changes, closeout, and final completion.",
  },
];

export default function Process() {
  return (
    <section id="how-we-help" className="py-[140px]">
      <Container>
        <div className="mb-[60px] grid grid-cols-2 items-end gap-[6vw] max900:grid-cols-1 max900:gap-6">
          <h2 className="m-0 text-[clamp(2.6rem,6vw,5rem)] font-medium leading-[0.95] tracking-[-0.05em]">
            How we help.
          </h2>
          <p className="max-w-[46ch] text-[1.12rem] leading-[1.7] text-muted">
            We help owners understand the path ahead, make informed decisions
            early, and move from planning through construction with fewer
            surprises.
          </p>
        </div>

        <div>
          {steps.map((step, i) => (
            <div
              key={step.title}
              className={`grid grid-cols-[130px_0.8fr_1.2fr] items-start gap-[5vw] border-t border-line py-[clamp(40px,6vh,64px)] max900:grid-cols-[70px_1fr] ${
                i === steps.length - 1 ? "border-b" : ""
              }`}
            >
              <div className="text-[clamp(2.4rem,4vw,3.4rem)] font-semibold leading-[0.8] text-transparent [-webkit-text-stroke:1.4px_#e30613]">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="text-[clamp(1.5rem,2.4vw,2.1rem)] font-medium leading-[1.05] max900:col-start-2">
                {step.title}
              </h3>
              <p className="text-[1.05rem] leading-[1.75] text-muted max900:col-start-2">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
