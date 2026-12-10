import { ArrowUpRight, Download } from "lucide-react";
import { portfolioContent } from "@/content/portfolio";

export function Contact() {
  return (
    <section
      id="contact"
      className="mt-6 flex flex-col gap-8 rounded-3xl bg-foreground px-7 py-12 text-background sm:px-12 sm:py-14 md:flex-row md:items-center md:justify-between"
    >
      <div className="max-w-xl">
        <h2 className="editorial-heading mb-3 text-3xl sm:text-4xl">
          Let&apos;s build something useful.
        </h2>
        <p className="text-[15px] leading-7 text-background/70 sm:text-base">
          {portfolioContent.availability}
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-5 text-sm">
          {portfolioContent.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-background/80 underline decoration-background/30 underline-offset-4 transition hover:text-background hover:decoration-background"
              >
                {social.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
        <a
          href={`mailto:${portfolioContent.email}`}
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-background px-6 font-medium text-foreground transition hover:opacity-90"
        >
          {portfolioContent.email}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
        <a
          href={portfolioContent.resumeHref}
          download
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-background/25 px-6 font-medium text-background transition hover:border-background/60"
        >
          <Download className="h-4 w-4" />
          Download CV
        </a>
      </div>
    </section>
  );
}
