"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { portfolioContent } from "@/content/portfolio";
import { cn } from "@/lib/utils";

export function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items = portfolioContent.experiences;

  return (
    <section id="experience" className="section-spacing">
      <p className="section-eyebrow">01 — Experience</p>
      <h2 className="section-title">Where I&apos;ve worked</h2>

      <ol className="relative">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          const isLast = index === items.length - 1;
          const panelId = `experience-panel-${index}`;
          const buttonId = `experience-button-${index}`;

          return (
            <li
              key={`${item.company}-${item.role}`}
              className="grid grid-cols-[20px_minmax(0,1fr)] gap-x-4 sm:grid-cols-[150px_20px_minmax(0,1fr)] sm:gap-x-6"
            >
              {/* Period — desktop column */}
              <div className="hidden pt-[1.45rem] font-mono text-[13px] leading-6 text-muted-foreground sm:block">
                {item.start} — {item.end}
              </div>

              {/* Timeline rail */}
              <div className="flex flex-col items-center" aria-hidden="true">
                <div className={cn("h-7 w-px", index === 0 ? "bg-transparent" : "bg-border")} />
                <div
                  className={cn(
                    "h-3 w-3 shrink-0 rounded-full border-2 border-brand transition-colors duration-300",
                    isOpen ? "bg-brand" : "bg-background"
                  )}
                />
                <div className={cn("w-px flex-1", isLast ? "bg-transparent" : "bg-border")} />
              </div>

              <div className="min-w-0 py-2.5">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className={cn(
                      "flex w-full items-center justify-between gap-4 rounded-xl border bg-card px-4 py-4 text-left transition-colors sm:px-5",
                      isOpen
                        ? "border-brand/40"
                        : "border-border hover:border-foreground/25"
                    )}
                  >
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="font-mono text-xs text-muted-foreground sm:hidden">
                        {item.start} — {item.end}
                      </span>
                      <span className="text-base font-semibold text-foreground sm:text-lg">
                        {item.role}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {item.company} · {item.location}
                      </span>
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-foreground">
                      <Plus
                        className={cn(
                          "h-4 w-4 transition-transform duration-300",
                          isOpen && "rotate-45"
                        )}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col gap-4 px-1 pb-4 pt-5 sm:px-5">
                        <p className="text-[15px] leading-7 text-foreground/80">{item.summary}</p>
                        <ul className="flex list-disc flex-col gap-2 pl-5 text-[15px] leading-6 text-muted-foreground marker:text-brand">
                          {item.highlights.map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-2">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-brand-soft px-2.5 py-1 font-mono text-xs text-brand-ink"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
