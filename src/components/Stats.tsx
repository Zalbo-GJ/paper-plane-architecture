import Container from "./Container";

const stats = [
  {
    eyebrow: "Principal",
    value: "17+",
    label: "Years of Professional Experience",
  },
  { eyebrow: "Licensed", value: "10+", label: "States" },
  {
    eyebrow: "Institutional",
    value: "K-12",
    label: "Higher Education · Public Sector",
  },
  {
    eyebrow: "Principal-Led",
    value: "Every Project",
    label: "From First Meeting to Final Completion",
  },
];

export default function Stats() {
  return (
    <section
      id="impact"
      aria-label="Firm statistics"
      className="border-y border-line"
    >
      <Container className="grid grid-cols-4 max900:grid-cols-2 max560:grid-cols-1">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`min-h-[190px] border-r border-line px-7 py-[34px] max560:border-r-0 max900:border-b max900:border-line ${
              i === stats.length - 1 ? "border-r-0" : ""
            }`}
          >
            <span className="block text-[0.72rem] font-bold uppercase tracking-[0.13em] text-muted">
              {stat.eyebrow}
            </span>
            <strong className="mt-[10px] block text-[clamp(2.4rem,4.6vw,4.4rem)] font-extrabold leading-none tracking-[-0.045em]">
              {stat.value}
            </strong>
            <span className="mt-[18px] block text-[0.92rem] text-muted">
              {stat.label}
            </span>
          </div>
        ))}
      </Container>
    </section>
  );
}
