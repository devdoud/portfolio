import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { portfolioContent } from "@/content/portfolio";

// ── Social icon map ────────────────────────────────────────────────────────────

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  x: XIcon,
  twitter: XIcon,
  email: MailIcon,
};

function getSocialIcon(label: string) {
  const key = label.toLowerCase();
  return ICON_MAP[key] ?? null;
}

// ── Hero section ───────────────────────────────────────────────────────────────

export function Hero() {
  return (
    <section
      id="top"
      className="flex flex-col-reverse gap-12 pb-16 pt-14 sm:pt-20 md:flex-row md:items-center md:gap-14 md:pb-24"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-6">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-brand">
          {portfolioContent.role}
        </p>
        <h1 className="editorial-heading text-[2.6rem] leading-[1.04] text-foreground sm:text-6xl">
          I turn rough ideas into clean, useful products.
        </h1>
        <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          {portfolioContent.intro}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="#projects"
            className="group inline-flex h-11 items-center gap-2 rounded-lg bg-foreground px-5 text-[15px] font-medium text-background transition hover:opacity-90"
          >
            See my work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex h-11 items-center rounded-lg border border-border bg-card px-5 text-[15px] font-medium text-foreground transition hover:border-foreground/30"
          >
            Get in touch
          </a>

          <div className="ml-1 flex items-center gap-1">
            {portfolioContent.socials.map((social) => {
              const Icon = getSocialIcon(social.label);
              return (
                <Link
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition hover:bg-foreground/5 hover:text-foreground"
                >
                  {Icon ? (
                    <Icon className="h-[18px] w-[18px]" />
                  ) : (
                    <span className="text-xs font-medium">{social.label[0]}</span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative w-40 shrink-0 sm:w-52 md:w-72">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-secondary">
          <Image
            src="/pro.jpg"
            alt={portfolioContent.name}
            fill
            sizes="(max-width: 768px) 208px, 288px"
            className="object-cover object-top"
            priority
          />
        </div>
      </div>
    </section>
  );
}
