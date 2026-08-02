import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import FeaturedProject from "@/components/FeaturedProject";
import MoreWork from "@/components/MoreWork";
import Stats from "@/components/Stats";
import WhoWeServe from "@/components/WhoWeServe";
import Quote from "@/components/Quote";
import Process from "@/components/Process";
import Principal from "@/components/Principal";
import ContactCta from "@/components/ContactCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Statement />
        <FeaturedProject />
        <MoreWork />
        <Quote />
        <WhoWeServe />
        <Process />
        <Principal />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
