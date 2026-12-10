"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  portfolioContent,
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/content/portfolio";
import { cn } from "@/lib/utils";

type Filter = "All" | ProjectCategory;

function ProjectLink({
  project,
  className,
  children,
}: {
  project: Project;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={`/projects/${project.slug}`} className={className}>
      {children}
    </Link>
  );
}

/** Abstract browser window used as a preview when no screenshot is available. */
function BrowserPreview() {
  return (
    <div className="flex h-full min-h-64 bg-brand-soft pl-6 pt-6 sm:pl-8 sm:pt-8" aria-hidden="true">
      <div className="flex flex-1 flex-col rounded-tl-xl border border-b-0 border-r-0 border-border bg-card shadow-[0_10px_30px_-12px] shadow-brand/30 transition-transform duration-500 group-hover:-translate-x-1 group-hover:-translate-y-1">
        <div className="flex gap-1.5 border-b border-border px-3.5 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
        </div>
        <div className="flex flex-col gap-2.5 p-5">
          <div className="h-3.5 w-1/2 rounded bg-foreground" />
          <div className="h-2 w-4/5 rounded bg-secondary" />
          <div className="h-2 w-2/3 rounded bg-secondary" />
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            <div className="h-16 rounded-lg bg-secondary" />
            <div className="h-16 rounded-lg bg-brand/20" />
            <div className="h-16 rounded-lg bg-secondary" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Phone mock-up: shows the first screenshot, or an abstract app screen. */
function PhonePreview({ shot }: { shot?: Project["screenshots"][number] }) {
  return (
    <div className="flex min-h-72 items-end justify-center overflow-hidden bg-brand-soft px-6 pt-8 sm:pt-10">
      <div className="w-[200px] rounded-t-[2rem] border border-b-0 border-border bg-card p-2 pb-0 shadow-[0_10px_30px_-12px] shadow-brand/30 transition-transform duration-500 group-hover:-translate-y-1.5">
        <div className="relative h-[260px] overflow-hidden rounded-t-[1.5rem] bg-secondary">
          {shot ? (
            <Image src={shot.src} alt={shot.alt} fill sizes="200px" className="object-cover object-top" />
          ) : (
            <div className="flex flex-col gap-2.5 p-4" aria-hidden="true">
              <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-border" />
              <div className="h-3 w-2/3 rounded bg-foreground" />
              <div className="h-2 w-full rounded bg-card" />
              <div className="h-24 rounded-xl bg-brand/25" />
              <div className="grid grid-cols-2 gap-2">
                <div className="h-14 rounded-lg bg-card" />
                <div className="h-14 rounded-lg bg-card" />
              </div>
              <div className="h-9 rounded-lg bg-foreground" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <ProjectLink
      project={project}
      className="group mb-5 grid overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-foreground/25 md:grid-cols-[1.25fr_1fr]"
    >
      {project.platform === "mobile" ? (
        <PhonePreview shot={project.screenshots[0]} />
      ) : project.screenshots[0] ? (
        <div className="relative min-h-64 overflow-hidden bg-brand-soft">
          <Image
            src={project.screenshots[0].src}
            alt={project.screenshots[0].alt}
            fill
            sizes="(max-width: 768px) 100vw, 560px"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <BrowserPreview />
      )}
      <div className="flex flex-col gap-4 p-6 sm:p-8">
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-brand">
          Featured · {project.year}
        </span>
        <h3 className="text-2xl font-semibold tracking-tight text-foreground">{project.title}</h3>
        <p className="text-[15px] leading-7 text-muted-foreground">{project.description}</p>
        <dl className="flex flex-col gap-2 border-t border-border pt-4 text-sm">
          {project.role && (
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Role</dt>
              <dd className="text-right text-foreground/90">{project.role}</dd>
            </div>
          )}
          {project.stack && (
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Stack</dt>
              <dd className="text-right text-foreground/90">{project.stack.join(" · ")}</dd>
            </div>
          )}
        </dl>
        <span className="mt-auto flex flex-wrap items-center gap-3 pt-2">
          <span className="inline-flex items-center gap-1 text-[15px] font-medium text-brand">
            View project
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
          {project.clientProject && (
            <span className="font-mono text-xs text-muted-foreground">Client project</span>
          )}
        </span>
      </div>
    </ProjectLink>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <ProjectLink
      project={project}
      className="group flex h-full flex-col gap-3.5 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground/25 sm:p-6"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-muted-foreground">
          {project.categories.join(" / ")} · {project.year}
        </span>
        <span className="flex items-center gap-2">
          {project.clientProject && (
            <span className="rounded-full bg-secondary px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
              Client project
            </span>
          )}
          <ArrowRight className="h-[18px] w-[18px] text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-foreground" />
        </span>
      </div>
      <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
      <p className="text-sm leading-6 text-muted-foreground">{project.description}</p>
      {project.stack && project.stack.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-foreground/75"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </ProjectLink>
  );
}

export function Projects() {
  const projects = portfolioContent.projects;
  const [filter, setFilter] = useState<Filter>("All");

  const filters = useMemo<Filter[]>(
    () => [
      "All",
      ...projectCategories.filter((c) => projects.some((p) => p.categories.includes(c))),
    ],
    [projects]
  );

  const visible = projects.filter((p) => filter === "All" || p.categories.includes(filter));
  const featured = visible.find((p) => p.featured);
  const rest = visible.filter((p) => p !== featured);

  return (
    <section id="projects" className="section-spacing">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="section-eyebrow">02 — Projects</p>
          <h2 className="section-title mb-0">Things I&apos;ve built</h2>
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-1 rounded-xl bg-secondary p-1"
        >
          {filters.map((f) => {
            const active = f === filter;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className={cn(
                  "relative h-9 rounded-lg px-3.5 text-sm transition-colors",
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 rounded-lg bg-card shadow-sm"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
                  />
                )}
                <span className="relative">{f}</span>
              </button>
            );
          })}
        </div>
      </div>

      {featured && <FeaturedProject project={featured} />}

      <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {rest.map((project) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 && (
        <p className="text-sm text-muted-foreground">No project in this category yet.</p>
      )}
    </section>
  );
}
