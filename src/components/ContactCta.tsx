import Link from "next/link";
import Container from "./Container";

export default function ContactCta() {
  return (
    <section
      id="contact"
      className="border-t-2 border-ink py-[clamp(140px,22vh,260px)] text-center"
    >
      <Container>
        <h2 className="mx-auto max-w-[16ch] text-[clamp(3.4rem,9vw,8rem)] font-medium leading-[0.92] tracking-[-0.05em]">
          What&apos;s standing in your way?
        </h2>
        <p className="mx-auto mb-[44px] mt-8 max-w-[40ch] text-[1.2rem] text-muted">
          Let&apos;s start with one conversation and define the clearest next
          step for your project.
        </p>
        <Link
          href="/contact"
          className="inline-block rounded-full border-[1.5px] border-ink px-[34px] py-4 text-[0.82rem] font-bold uppercase tracking-[0.16em] transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white"
        >
          Start the Conversation
        </Link>
      </Container>
    </section>
  );
}
