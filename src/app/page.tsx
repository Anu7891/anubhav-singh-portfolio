import { Nav } from "@/components/Nav";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CommandPalette } from "@/components/CommandPalette";
import { BackToTop } from "@/components/BackToTop";
import { ChatBot } from "@/components/ChatBot";
import { ThemeCustomizer } from "@/components/ThemeCustomizer";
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
import { site } from "@/lib/data";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <CommandPalette />
      <main id="main">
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
      <BackToTop />
      <ThemeCustomizer />
      <ChatBot />
    </>
  );
}
