import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Contact — Paper Plane Architecture",
  description:
    "Start a conversation with Paper Plane Architecture. Studios in New York and Brooklyn.",
};

const studios = [
  {
    city: "New York",
    address: ["1270 Avenue of the Americas, 7th Floor", "New York, NY 10020"],
    mapQuery: "1270+Avenue+of+the+Americas+7th+Floor+New+York+NY+10020",
  },
  {
    city: "Brooklyn",
    address: ["533 86th Street", "Brooklyn, NY 11209"],
    mapQuery: "533+86th+Street+Brooklyn+NY+11209",
  },
];

const inputClasses =
  "w-full border-b border-line bg-transparent py-3 text-[1.05rem] text-ink transition-colors focus:border-accent focus:outline-none";
const labelClasses =
  "mb-[9px] block text-[0.72rem] font-bold uppercase tracking-[0.14em] text-muted";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="pb-[70px] pt-[clamp(150px,22vh,260px)]">
          <Container>
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              Start a Conversation
            </span>
            <h1 className="mt-6 max-w-[14ch] text-[clamp(3rem,8vw,7rem)] font-medium leading-[0.94] tracking-[-0.03em]">
              Let&apos;s start the conversation.
            </h1>
            <p className="mt-8 max-w-[56ch] text-[clamp(1.15rem,1.7vw,1.5rem)] leading-[1.6] text-[#2c2a27]">
              Whether you&apos;re planning a new project or evaluating an
              existing facility, we&apos;d be happy to start the
              conversation. The clearest next step is usually a short
              discussion about what&apos;s ahead.
            </p>
          </Container>
        </section>

        <section className="pb-[140px]">
          <Container className="grid grid-cols-[1.15fr_0.85fr] items-start gap-[7vw] max900:grid-cols-1 max900:gap-[60px]">
          
            <form action="#" method="POST" noValidate>
              <div className="grid grid-cols-2 gap-x-[22px] max560:grid-cols-1">
                <div className="mb-6">
                  <label htmlFor="name" className={labelClasses}>
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className={inputClasses}
                  />
                </div>
                <div className="mb-6">
                  <label htmlFor="email" className={labelClasses}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className={inputClasses}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-[22px] max560:grid-cols-1">
                <div className="mb-6">
                  <label htmlFor="org" className={labelClasses}>
                    Organization / Company
                  </label>
                  <input
                    id="org"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    className={inputClasses}
                  />
                </div>
                <div className="mb-6">
                  <label htmlFor="type" className={labelClasses}>
                    Project Type
                  </label>
                  <select id="type" name="project_type" className={inputClasses}>
                    <option value="">Select one</option>
                    <option>K-12 Education</option>
                    <option>Higher Education</option>
                    <option>Religious</option>
                    <option>Commercial</option>
                    <option>Other / Not sure yet</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="location" className={labelClasses}>
                  Project Location
                </label>
                <input
                  id="location"
                  name="project_location"
                  type="text"
                  placeholder="City and state, if known"
                  className={inputClasses}
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className={labelClasses}>
                  How can we help?
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us a little about your project, your goals, or the questions you're trying to answer."
                  className={`${inputClasses} min-h-[130px] resize-y`}
                />
              </div>

              <button
                type="submit"
                className="mt-[14px] rounded-full border-[1.5px] border-ink bg-ink px-10 py-4 text-[0.82rem] font-bold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:border-accent hover:bg-accent"
              >
                Start the Conversation
              </button>

              <p className="mt-[26px] max-w-[52ch] text-[0.98rem] leading-[1.7] text-muted">
                Every project begins with a conversation. Tell us what
                you&apos;re planning, and you&apos;ll hear from the person
                best suited to understand it and guide the next steps.
              </p>
              <p className="mt-4 max-w-[52ch] text-[0.82rem] leading-[1.6] text-[#8a867f]">
                Your information will only be used to respond to your
                inquiry. See our{" "}
                <Link href="/privacy" className="border-b border-line text-muted">
                  Privacy Policy
                </Link>
                .
              </p>
            </form>

            <div>
              <div className="mb-11">
                <h3 className="mb-4 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-accent">
                  Email
                </h3>
                <Link
                  href="mailto:Info@PaperPlaneArchitecture.com"
                  className="block text-[1.5rem] font-medium leading-[1.2]"
                >
                  Info@PaperPlaneArchitecture.com
                </Link>
              </div>

              <div className="mb-11">
                <h3 className="mb-4 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-accent">
                  Phone
                </h3>
                <Link
                  href="tel:+13476520117"
                  className="block text-[1.5rem] font-medium leading-[1.2]"
                >
                  347-652-0117
                </Link>
                <p className="mt-1 text-muted">
                  Licensed in multiple states throughout the United States.
                </p>
              </div>

              <div>
                <h3 className="mb-4 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-accent">
                  Studios
                </h3>

                {studios.map((studio) => (
                  <div key={studio.city} className="mb-[30px]">
                    <div className="mb-[14px] aspect-video overflow-hidden bg-soft">
                      <iframe
                        src={`https://maps.google.com/maps?q=${studio.mapQuery}&z=15&output=embed`}
                        title={`Map of the ${studio.city} studio`}
                        loading="lazy"
                        className="h-full w-full border-0"
                      />
                    </div>
                    <h4 className="mb-[5px] text-[1.25rem] font-medium">
                      {studio.city}
                    </h4>
                    <address className="text-[0.98rem] not-italic leading-[1.6] text-muted">
                      {studio.address.map((line, i) => (
                        <span key={line}>
                          {line}
                          {i < studio.address.length - 1 && <br />}
                        </span>
                      ))}
                    </address>
                    <Link
                      href={`https://www.google.com/maps/search/?api=1&query=${studio.mapQuery}`}
                      className="mt-[10px] inline-block border-b border-accent/50 pb-[2px] text-[0.7rem] font-bold uppercase tracking-[0.12em] text-accent"
                    >
                      View on Google Maps →
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
