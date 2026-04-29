import Link from "next/link";
import { portfolioContent } from "@/content/portfolio";
import { ArrowUpRight, Database, LayoutTemplate, Sparkles, Component } from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  layout: LayoutTemplate,
  database: Database,
  sparkles: Sparkles,
  component: Component,
};

export function Projects() {
  return (
    <section id="projects" className="section-spacing">
      <h2 className="section-title">Things I&apos;ve built</h2>
      <div className="group/list grid grid-cols-1 sm:grid-cols-2 gap-4">
        {portfolioContent.projects.map((project) => {
          const Icon = project.icon ? ICON_MAP[project.icon] : null;

          const content = (
            <div className="flex h-full flex-col p-4 sm:p-5">
              <div className="mb-3 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {Icon && (
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary/50 text-muted-foreground shadow-sm transition-colors group-hover:bg-background group-hover:text-foreground">
                      <Icon className="h-4 w-4" />
                    </div>
                  )}
                  <h3 className="text-[15px] font-medium text-foreground sm:text-base">
                    {project.title}
                  </h3>
                </div>
                {project.href && (
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground group-hover:opacity-100" />
                )}
              </div>
              <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {project.description}
              </p>
              {project.stack && project.stack.length > 0 && (
                <div className="mt-auto flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-md border border-border bg-background/50 px-2.5 py-0.5 text-xs font-medium text-muted-foreground transition-colors group-hover:border-foreground/10 group-hover:text-foreground/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );

          const cardClass =
            "group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-foreground/20 hover:bg-secondary/30 hover:shadow-sm group-hover/list:opacity-50 hover:!opacity-100";

          return project.href ? (
            <Link
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className={cardClass}
            >
              {content}
            </Link>
          ) : (
            <div key={project.title} className={cardClass}>
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
