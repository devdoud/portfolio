import Link from "next/link";
import { portfolioContent } from "@/content/portfolio";

export function SelectedReads() {
  return (
    <section className="section-spacing">
      <h2 className="section-title">Selected reads</h2>
      <div className="flex flex-col gap-2 text-sm text-muted-foreground sm:text-[15px]">
        {portfolioContent.reads.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="editorial-link w-fit"
          >
            {item.title}
          </Link>
        ))}
      </div>
    </section>
  );
}
