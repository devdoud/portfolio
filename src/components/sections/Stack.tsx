import Link from "next/link";
import { portfolioContent } from "@/content/portfolio";
import { ArrowUpRight } from "lucide-react";

export function Stack() {
  return (
    <section id="stack" className="section-spacing">
      <h2 className="section-title">Tech I love</h2>
      <div className="group/list grid grid-cols-1 sm:grid-cols-2 gap-3">
        {portfolioContent.stack.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="group relative flex flex-col justify-between gap-2 overflow-hidden rounded-xl border border-transparent p-4 transition-all duration-300 hover:border-foreground/10 hover:bg-secondary/30 hover:shadow-sm group-hover/list:opacity-50 hover:!opacity-100"
          >
            <div className="flex items-center justify-between">
              <span className="text-[15px] font-medium text-foreground sm:text-base">
                {item.name}
              </span>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground group-hover:opacity-100" />
            </div>
            <span className="text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
