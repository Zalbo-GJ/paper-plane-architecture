import Container from "./Container";

const stats = [
  { value: "17+", label: "Years of Professional Experience" },
  { value: "10+", label: "States Licensed" },
  { value: "Institutional", label: "K-12 · Higher Education · Civic" },
  { value: "Principal-Led", label: "From First Meeting to Final Completion" },
];

export default function Stats() {
  return (
    <section
      id="impact"
      aria-label="Firm statistics"
      className="border-y border-line py-[100px]"
    >
      <Container className="grid grid-cols-4 max900:grid-cols-2 max560:grid-cols-1">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`min-h-[190px] border-r border-line px-7 py-[34px] max560:border-r-0 max900:border-b max900:border-line ${
              i === stats.length - 1 ? "border-r-0" : ""
            }`}
          >
            <strong className="block text-[clamp(1.8rem,3.4vw,3.2rem)] font-medium leading-none tracking-[-0.045em]">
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
