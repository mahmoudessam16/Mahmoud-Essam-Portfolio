import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Work } from "@/components/Work";
import { PlanetLayer } from "@/components/planet/PlanetLayer";
import { person } from "@/data/site";

export default function Page() {
  return (
    <>
      <Intro name={person.name} />
      <div className="notebook min-h-dvh overflow-x-clip">
        <PlanetLayer />
        <Header />
        <main id="main">
          <Hero />
          <Work />
          <About />
        </main>
        <Footer />
      </div>
    </>
  );
}
