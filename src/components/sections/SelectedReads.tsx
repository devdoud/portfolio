import Link from "next/link";
import { portfolioContent } from "@/content/portfolio";
import { BookOpen, ArrowUpRight } from "lucide-react";

export function SelectedReads() {
  return (
    <section className="section-spacing">
      <h2 className="section-title">Selected reads</h2>
      <div className="group/list flex flex-col gap-2">
        {portfolioContent.reads.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="group relative flex items-center justify-between rounded-xl border border-transparent p-3 transition-all duration-300 hover:border-foreground/10 hover:bg-secondary/30 hover:shadow-sm group-hover/list:opacity-50 hover:!opacity-100"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground/5 text-muted-foreground transition-colors group-hover:bg-foreground group-hover:text-background">
                <BookOpen className="h-4 w-4" />
              </div>
              <span className="text-[15px] font-medium text-foreground transition-colors group-hover:text-foreground/90 sm:text-base">
                {item.title}
              </span>
            </div>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground group-hover:opacity-100" />
          </Link>
        ))}
      </div>
    </section>
  );
}
