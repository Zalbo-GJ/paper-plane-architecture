import Container from "./Container";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end bg-[linear-gradient(180deg,rgba(0,0,0,0.25),rgba(0,0,0,0.65)),url('https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2200&q=80')] bg-cover bg-center bg-no-repeat text-white">
      <Container className="relative z-[2] pb-[76px] pt-[170px] max560:pb-[38px]">
        <h1 className="m-0 max-w-[1120px] text-[clamp(4rem,9.5vw,10rem)] font-medium leading-[0.84] tracking-[-0.075em] max560:text-[3.8rem]">
          Confidence.
          <br />
          Built.
        </h1>

        <p className="m-0 mt-[30px] max-w-[710px] text-[clamp(1.05rem,1.7vw,1.45rem)]">
          Helping schools, institutions, businesses, and communities make
          confident decisions from planning through project execution.
        </p>
      </Container>
    </section>
  );
}
