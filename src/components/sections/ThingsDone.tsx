import { portfolioContent } from "@/content/portfolio";

export function ThingsDone() {
  return (
    <section className="section-spacing">
      <h2 className="section-title">Things I&apos;ve done</h2>
      <ul className="space-y-3 text-sm leading-6 text-muted-foreground sm:text-[15px]">
        {portfolioContent.thingsDone.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-[9px] h-1.5 w-1.5 rounded-full bg-foreground/80" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
