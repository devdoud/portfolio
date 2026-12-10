import Link from "next/link";
import { portfolioContent } from "@/content/portfolio";
import { ArrowUpRight } from "lucide-react";

const cardClass =
  "group relative flex flex-col justify-between gap-2 overflow-hidden rounded-xl border border-transparent p-4 transition-all duration-300 hover:border-foreground/10 hover:bg-secondary/30 hover:shadow-sm group-hover/list:opacity-50 hover:!opacity-100";

export function Stack() {
  return (
    <section id="stack" className="section-spacing">
      <p className="section-eyebrow">03 — Stack</p>
      <h2 className="section-title">Tech I love</h2>
      <div className="group/list grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {portfolioContent.stack.map((item) => {
          const content = (
            <>
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-medium text-foreground sm:text-base">
                  {item.name}
                </span>
                {item.href && (
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground group-hover:opacity-100" />
                )}
              </div>
              <span className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </span>
            </>
          );

          return item.href ? (
            <Link
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className={cardClass}
            >
              {content}
            </Link>
          ) : (
            <div key={item.name} className={cardClass}>
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
