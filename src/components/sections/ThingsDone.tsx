import { portfolioContent } from "@/content/portfolio";
import { Check } from "lucide-react";

export function ThingsDone() {
  return (
    <section className="section-spacing">
      <h2 className="section-title">Things I&apos;ve done</h2>
      <ul className="group/list grid grid-cols-1 gap-2 sm:gap-3">
        {portfolioContent.thingsDone.map((item) => (
          <li
            key={item}
            className="group flex items-start gap-4 rounded-xl border border-transparent p-3 transition-all duration-300 hover:border-foreground/10 hover:bg-secondary/30 hover:shadow-sm group-hover/list:opacity-50 hover:!opacity-100"
          >
            <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-foreground/5 text-foreground/50 transition-colors duration-300 group-hover:bg-foreground group-hover:text-background">
              <Check className="h-3 w-3" />
            </div>
            <span className="text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-foreground/90 sm:text-[15px]">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
