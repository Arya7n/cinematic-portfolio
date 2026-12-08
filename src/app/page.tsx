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
    <main id="content" className="relative">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-[#050505]"
      >
        Skip to content
      </a>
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
