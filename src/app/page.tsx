import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Log } from "@/components/Log";
import { Work } from "@/components/Work";
import { MarginDoodles } from "@/components/MarginDoodles";
import { person } from "@/data/site";

export default function Page() {
  return (
    <>
      <Intro name={person.name} />
      <div className="notebook min-h-dvh overflow-x-clip">
        <MarginDoodles />
        <Header />
        <main id="main">
          <Hero />
          <Work />
          <Log />
          <About />
        </main>
        <Footer />
      </div>
    </>
  );
}
