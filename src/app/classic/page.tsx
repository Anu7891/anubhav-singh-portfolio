import { Nav } from "@/components/Nav";
import { ScrollProgress } from "@/components/ScrollProgress";
import { DeferredWidgets } from "@/components/DeferredWidgets";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { SideBuilds } from "@/components/sections/SideBuilds";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import type { Metadata } from "next";
import { site } from "@/lib/data";

// The previous design, kept so you can still open it at /classic.
// Not indexed, so Google only ranks the new homepage.
export const metadata: Metadata = {
  title: "Classic design",
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default function ClassicHome() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* Hero → About → Work Experience → Projects → Side builds → Skills →
            Achievements → Testimonials → Contact → Footer */}
        <Hero />
        <About />
        <Experience />
        <Projects />
        {site.showSideBuilds && <SideBuilds />}
        <Skills />
        <Stats />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <DeferredWidgets />
    </>
  );
}
