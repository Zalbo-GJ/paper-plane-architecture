import Container from "./Container";

export default function Quote() {
  return (
    <section className="bg-ink py-[140px] text-white">
      <Container>
        <blockquote className="m-0 max-w-[1200px] border-l-4 border-accent pl-8 text-[clamp(2.6rem,6vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.04em]">
          Great buildings happen because thousands of decisions are made
          correctly.
        </blockquote>
      </Container>
    </section>
  );
}
