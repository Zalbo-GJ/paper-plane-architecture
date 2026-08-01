import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import FeaturedProject from "@/components/FeaturedProject";
import Stats from "@/components/Stats";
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
      </main>
      <Footer />
    </>
  );
}
