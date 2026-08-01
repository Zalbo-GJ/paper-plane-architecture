import Container from "./Container";
import Button from "./Button";

export default function ContactCta() {
  return (
    <section
      id="contact"
      className="bg-ink py-[180px] text-center text-white"
    >
      <Container>
        <h2 className="mx-auto max-w-[900px] text-[clamp(4rem,9vw,8rem)] font-medium leading-[0.9] tracking-[-0.06em]">
          What&apos;s standing
          <br />
          in your way?
        </h2>
        <p className="mx-auto my-[30px] max-w-[700px] text-[1.4rem]">
          Let&apos;s solve the next challenge together.
        </p>
        <Button href="mailto:Info@PaperPlaneArchitecture.com" variant="light">
          Start the Conversation
        </Button>
      </Container>
    </section>
  );
}
