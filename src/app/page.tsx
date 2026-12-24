import { Suspense } from "react";
import { Nav } from "@/components/Nav";
import { PageEffects } from "@/components/PageEffects";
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
import { site } from "@/lib/data";

export default function Home() {
  return (
    <>
      <PageEffects />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* Hero → About → Work Experience → Projects → Side builds → Skills →
            Achievements → Testimonials → Contact → Footer */}
        <Hero />
        {/* Each Suspense boundary lets React wake up one section at a time instead of the whole page in one go. */}
        <Suspense><About /></Suspense>
        <Suspense><Experience /></Suspense>
        <Suspense><Projects /></Suspense>
        {site.showSideBuilds && <Suspense><SideBuilds /></Suspense>}
        <Suspense><Skills /></Suspense>
        <Suspense><Stats /></Suspense>
        <Suspense><Testimonials /></Suspense>
        <Suspense><Contact /></Suspense>
      </main>
      <Footer />
      <DeferredWidgets />
    </>
  );
}
