import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Process from "@/components/Process";
import About from "@/components/About";
import Voices from "@/components/Voices";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileCta from "@/components/MobileCta";
import { site } from "@/content/site";

const on = site.sections;

// Reorder or remove sections here. Copy and colours live in content/site.ts.
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        {on.marquee && <Marquee />}
        {on.services && <Services />}
        {on.work && <Work />}
        {on.process && <Process />}
        {on.about && <About />}
        {on.testimonials && <Voices />}
        {on.faq && <Faq />}
        <Contact />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
