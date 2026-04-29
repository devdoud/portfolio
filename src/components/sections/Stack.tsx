import Link from "next/link";
import { portfolioContent } from "@/content/portfolio";

export function Stack() {
  return (
    <section id="stack" className="section-spacing">
      <h2 className="section-title">Tech I love</h2>
      <div className="flex flex-col gap-3">
        {portfolioContent.stack.map((item) => (
          <div
            key={item.name}
            className="-mx-2 flex flex-col gap-1 rounded-md px-2 py-1 sm:flex-row sm:items-baseline sm:gap-2"
          >
            <Link
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="editorial-link w-fit text-[15px] font-medium text-foreground sm:text-base"
            >
              {item.name}
            </Link>
            <span className="text-sm leading-6 text-muted-foreground sm:text-[15px]">
              {item.description}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
