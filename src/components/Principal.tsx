import Container from "./Container";

export default function Principal() {
  return (
    <section id="about" className="bg-ink py-[140px] text-white">
      <Container className="grid grid-cols-[0.9fr_1.1fr] items-center gap-[8vw] max900:grid-cols-1 max900:gap-12">
        <div className="flex aspect-[4/5] items-center justify-center border border-white/25 bg-[linear-gradient(135deg,#222,#0e0e0e)] p-10 text-center text-[0.8rem] uppercase leading-[1.9] tracking-[0.06em] text-white/55">
          Authentic principal photograph: site visit, client meeting, or
          completed school project.
        </div>

        <div>
          <h2 className="m-0 text-[clamp(2.6rem,5vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.05em]">
            The architect you meet is the architect who stays with the project.
          </h2>
          <p className="mt-7 max-w-[650px] text-[1.14rem] leading-[1.75] text-white/80">
            Paper Plane is structured around direct leadership, consistent
            communication, and accountability from early planning through
            construction. Clients work with the principal from the first meeting
            to final completion.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-[30px] border-t border-white/25 pt-6 max560:grid-cols-1">
            <div>
              <strong className="block text-[2.2rem] font-medium leading-none">
                17+
              </strong>
              <span className="mt-2 block text-white/60">
                Years of Professional Experience
              </span>
            </div>
            <div>
              <strong className="block text-[2.2rem] font-medium leading-none">
                2018
              </strong>
              <span className="mt-2 block text-white/60">
                Paper Plane Architecture Founded
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
