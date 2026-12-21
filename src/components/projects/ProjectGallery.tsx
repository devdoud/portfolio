"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ImageIcon, X } from "lucide-react";
import type { Project } from "@/content/portfolio";
import { cn } from "@/lib/utils";

const PLACEHOLDER_COUNT = { mobile: 4, web: 3 } as const;

function DeviceFrame({
  platform,
  aspect = "9 / 19.5",
  children,
}: {
  platform: Project["platform"];
  aspect?: string;
  children: React.ReactNode;
}) {
  if (platform === "mobile") {
    return (
      <div className="w-[220px] shrink-0 rounded-[2.2rem] border border-border bg-card p-2 shadow-[0_20px_40px_-24px] shadow-foreground/25 sm:w-[240px]">
        <div
          className="relative overflow-hidden rounded-[1.75rem] bg-secondary"
          style={{ aspectRatio: aspect }}
        >
          {children}
        </div>
      </div>
    );
  }
  return (
    <div className="w-[min(85vw,560px)] shrink-0 overflow-hidden rounded-xl border border-border bg-card shadow-[0_20px_40px_-24px] shadow-foreground/25">
      <div className="flex gap-1.5 border-b border-border px-3.5 py-3" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
      </div>
      <div className="relative aspect-[16/10] bg-secondary">{children}</div>
    </div>
  );
}

function Placeholder({ index, slug }: { index: number; slug: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-border/80 text-center text-muted-foreground [border-radius:inherit]">
      <ImageIcon className="h-6 w-6 opacity-60" aria-hidden="true" />
      <span className="text-xs">Screenshot {index + 1}</span>
      {process.env.NODE_ENV === "development" && (
        <span className="px-3 font-mono text-[10px] opacity-70">
          public/projects/{slug}/{index + 1}.png
        </span>
      )}
    </div>
  );
}

export function ProjectGallery({ project }: { project: Project }) {
  const shots = project.screenshots;
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (delta: number) =>
      setActive((i) => (i === null ? i : (i + delta + shots.length) % shots.length)),
    [shots.length]
  );

  useEffect(() => {
    if (active === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [active, close, step]);

  const current = active === null ? null : shots[active];

  return (
    <>
      <div className="-mx-5 overflow-x-auto px-5 pb-6 pt-2 [scrollbar-width:thin] sm:-mx-8 sm:px-8">
        <ul className="flex snap-x snap-mandatory gap-5">
          {shots.length > 0
            ? shots.map((shot, index) => (
                <li key={shot.src} className="snap-start">
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Enlarge screenshot: ${shot.alt}`}
                    className="group block cursor-zoom-in rounded-[2.2rem] text-left"
                  >
                    <DeviceFrame platform={project.platform} aspect={project.screenAspect}>
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes={project.platform === "mobile" ? "240px" : "560px"}
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </DeviceFrame>
                  </button>
                </li>
              ))
            : Array.from({ length: PLACEHOLDER_COUNT[project.platform] }, (_, index) => (
                <li key={index} className="snap-start">
                  <DeviceFrame platform={project.platform} aspect={project.screenAspect}>
                    <Placeholder index={index} slug={project.slug} />
                  </DeviceFrame>
                </li>
              ))}
        </ul>
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-10"
            onClick={close}
          >
            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "relative h-full w-full",
                project.platform === "mobile" ? "max-w-[420px]" : "max-w-5xl"
              )}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 768px) 100vw, 1024px"
                className="object-contain"
              />
            </motion.div>

            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
            {shots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  aria-label="Previous screenshot"
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  aria-label="Next screenshot"
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <p className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-xs text-white/70">
                  {(active ?? 0) + 1} / {shots.length}
                </p>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
