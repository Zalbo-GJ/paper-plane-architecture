import Container from "./Container";

export default function Principal() {
  return (
    <section id="about" className="bg-ink py-[140px] text-white">
      <Container className="grid grid-cols-[0.9fr_1.1fr] items-center gap-[8vw] max900:grid-cols-1 max900:gap-12">
        <div className="relative aspect-[4/5] border border-white/20">
          <span className="absolute left-[14px] top-[14px] z-[5] bg-accent px-[9px] py-[6px] text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-white">
            Replace before launch
          </span>
          <div className="flex h-full items-center justify-center bg-[linear-gradient(135deg,#232323,#0f0f0f)] p-10 text-center text-[0.76rem] uppercase leading-[2] tracking-[0.1em] text-[#9a9a9a]">
            Authentic principal photograph:
            <br />
            walking a site · reviewing plans · meeting a superintendent
          </div>
        </div>

        <div>
          <span className="text-[0.75rem] font-bold uppercase tracking-[0.11em] text-accent">
            Principal-Led
          </span>
          <h2 className="m-0 mt-3 text-[clamp(2.6rem,4.8vw,4.4rem)] font-medium leading-[0.95] tracking-[-0.05em]">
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
