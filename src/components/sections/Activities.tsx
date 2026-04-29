import Image from "next/image";
import { portfolioContent } from "@/content/portfolio";

export function Activities() {
  return (
    <section className="section-spacing">
      <h2 className="section-title">My activities</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {portfolioContent.activityPhotos.map((activity) => (
          <figure key={activity.title} className="space-y-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-secondary/30">
              <Image
                src={activity.image}
                alt={activity.alt}
                fill
                sizes="(max-width: 640px) 50vw, 180px"
                className="object-cover transition duration-300 hover:scale-[1.02]"
                style={{ objectPosition: activity.objectPosition }}
              />
            </div>
            <figcaption className="text-sm text-muted-foreground">
              {activity.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
