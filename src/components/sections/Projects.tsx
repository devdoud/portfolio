import Link from "next/link";
import { portfolioContent } from "@/content/portfolio";

export function Projects() {
  return (
    <section id="projects" className="section-spacing">
      <h2 className="section-title">Things I&apos;ve built</h2>
      <div className="flex flex-col gap-4">
        {portfolioContent.projects.map((project) => {
          const content = (
            <div className="space-y-1">
              <p className="text-[15px] font-medium text-foreground sm:text-base">
                {project.title}
              </p>
              <p className="text-sm leading-6 text-muted-foreground sm:text-[15px]">
                {project.description}
              </p>
            </div>
          );

          return project.href ? (
            <Link
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="group -mx-2 rounded-md border border-transparent px-2 py-1 transition hover:border-border/80 hover:bg-secondary/35"
            >
              {content}
            </Link>
          ) : (
            <div key={project.title} className="-mx-2 rounded-md px-2 py-1">
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
