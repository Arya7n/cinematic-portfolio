import { ActiveSectionObserver } from "@/components/layout/ActiveSectionObserver";
import { Navigation } from "@/components/layout/Navigation";
import { Preloader } from "@/components/layout/Preloader";
import { SectionIndicator } from "@/components/layout/SectionIndicator";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Engineering } from "@/components/sections/Engineering";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Technology } from "@/components/sections/Technology";

export default function HomePage() {
  return (
    <main className="relative">
      <Preloader />
      <Navigation />
      <SectionIndicator />
      <ActiveSectionObserver />
      <Hero />
      <About />
      <Technology />
      <Projects />
      <Engineering />
      <Experience />
      <Contact />
    </main>
  );
}
