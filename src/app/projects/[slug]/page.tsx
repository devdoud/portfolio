import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { portfolioContent } from "@/content/portfolio";

type Params = { slug: string };

const projects = portfolioContent.projects;

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.title} — ${portfolioContent.name}`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title,
      description: project.description,
      type: "article",
      url: `/projects/${project.slug}`,
    },
    twitter: { card: "summary_large_image", title, description: project.description },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <div id="content" className="page-container flex flex-1 flex-col pb-16">
        {/* Header */}
        <header className="pb-10 pt-10 sm:pt-14">
          <Link
            href="/#projects"
            className="group mb-8 inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            All projects
          </Link>

          <p className="mb-4 font-mono text-xs uppercase tracking-[0.08em] text-brand">
            {project.categories.join(" / ")} · {project.year}
          </p>
          <h1 className="editorial-heading mb-5 text-4xl leading-[1.05] text-foreground sm:text-6xl">
            {project.title}
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-11 items-center gap-2 rounded-lg bg-foreground px-5 text-[15px] font-medium text-background transition hover:opacity-90"
              >
                View on GitHub
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
            {project.clientProject && (
              <span className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm text-muted-foreground">
                <Lock className="h-4 w-4" aria-hidden="true" />
                Client project — private code
              </span>
            )}
          </div>
        </header>

        {/* Cover */}
        {project.cover && (
          <div className="relative mb-12 aspect-video overflow-hidden rounded-2xl border border-border bg-secondary sm:mb-16">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>
        )}

        {/* Screenshots */}
        <section aria-label="Screenshots">
          <ProjectGallery project={project} />
        </section>

        {/* Details */}
        <div className="grid gap-12 border-t border-border/70 py-14 sm:py-20 md:grid-cols-[minmax(0,1fr)_280px] md:gap-16">
          <div className="flex min-w-0 flex-col gap-12">
            {project.problem && (
              <section>
                <p className="section-eyebrow">The problem</p>
                <p className="text-lg leading-8 text-foreground/85">{project.problem}</p>
              </section>
            )}
            {project.features && project.features.length > 0 && (
              <section>
                <p className="section-eyebrow">What I built</p>
                <ul className="flex flex-col gap-3">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 rounded-xl border border-border bg-card p-4 text-[15px] leading-7 text-foreground/85"
                    >
                      <span
                        className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside>
            <dl className="flex flex-col gap-6 text-sm md:sticky md:top-24">
              {project.role && (
                <div>
                  <dt className="section-eyebrow">Role</dt>
                  <dd className="text-foreground/90">{project.role}</dd>
                </div>
              )}
              <div>
                <dt className="section-eyebrow">Year</dt>
                <dd className="text-foreground/90">{project.year}</dd>
              </div>
              {project.stack && project.stack.length > 0 && (
                <div>
                  <dt className="section-eyebrow">Stack</dt>
                  <dd className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-brand-soft px-2.5 py-1 font-mono text-xs text-brand-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </aside>
        </div>

        {/* Prev / next */}
        <nav
          aria-label="More projects"
          className="mb-10 grid gap-4 border-t border-border/70 pt-10 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prev.slug}`}
            className="group flex flex-col gap-1 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground/25"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              Previous
            </span>
            <span className="text-lg font-semibold text-foreground">{prev.title}</span>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="group flex flex-col items-end gap-1 rounded-2xl border border-border bg-card p-5 text-right transition-colors hover:border-foreground/25"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              Next
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="text-lg font-semibold text-foreground">{next.title}</span>
          </Link>
        </nav>

        <Contact />
      </div>
      <Footer />
    </main>
  );
}
