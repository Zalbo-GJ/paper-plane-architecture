import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import FeaturedProject from "@/components/FeaturedProject";
import Stats from "@/components/Stats";
import Quote from "@/components/Quote";
import Process from "@/components/Process";
import ContactCta from "@/components/ContactCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Statement />
        <FeaturedProject />
        <Stats />
        <Quote />
        <Process />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
