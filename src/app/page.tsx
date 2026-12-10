import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <div id="content" className="page-container flex flex-1 flex-col pb-16">
        <Hero />
        <div className="divide-y divide-border/70">
          <Experience />
          <Projects />
          <Stack />
        </div>

        <Contact />
      </div>
      <Footer />
    </main>
  );
}
