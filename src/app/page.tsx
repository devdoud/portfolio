import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ThingsDone } from "@/components/sections/ThingsDone";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";
import { SelectedReads } from "@/components/sections/SelectedReads";
import { Activities } from "@/components/sections/Activities";
import { portfolioContent } from "@/content/portfolio";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 pb-16 pt-6 sm:px-6">
        <Hero />
        <section id="about" className="section-spacing">
          <p className="max-w-2xl text-[15px] leading-7 text-muted-foreground sm:text-base">
            {portfolioContent.bio}
          </p>
        </section>
        <ThingsDone />
        <Projects />
        <Stack />
        <SelectedReads />
        <Activities />
        <section id="contact" className="section-spacing pb-0">
          <h2 className="section-title">Get in touch</h2>
          <p className="mb-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-[15px]">
            {portfolioContent.availability}
          </p>
          <a
            href={`mailto:${portfolioContent.email}`}
            className="inline-flex text-[15px] text-foreground underline decoration-border underline-offset-4 transition hover:decoration-foreground"
          >
            {portfolioContent.email}
          </a>
        </section>
      </div>
      <Footer />
    </main>
  );
}
