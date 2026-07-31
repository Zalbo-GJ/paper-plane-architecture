import Container from "./Container";

const stats = [
  { value: "200+", label: "Projects" },
  { value: "20+", label: "Years of experience" },
  { value: "10+", label: "States served" },
  { value: "$500M+", label: "Construction value" },
];

export default function Stats() {
  return (
    <section id="impact" aria-label="Firm statistics" className="border-y border-line">
      <Container className="grid grid-cols-4 max900:grid-cols-2 max560:grid-cols-1">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`min-h-[190px] border-r border-line px-7 py-[34px] max560:border-r-0 max900:border-b max900:border-line ${
              i === stats.length - 1 ? "border-r-0" : ""
            }`}
          >
            <strong className="block text-[clamp(2.4rem,5vw,5rem)] font-medium leading-none tracking-[-0.055em]">
              {stat.value}
            </strong>
            <span className="mt-[18px] block text-[0.78rem] font-bold uppercase tracking-[0.13em] text-muted">
              {stat.label}
            </span>
          </div>
        ))}
      </Container>
    </section>
  );
}
