"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { portfolioContent } from "@/content/portfolio";

function TiltCard({ activity }: { activity: (typeof portfolioContent.activityPhotos)[0] }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.figure
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group/card relative space-y-2 transition-all duration-300 group-hover/list:opacity-50 hover:!opacity-100"
    >
      <div
        style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}
        className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-secondary/30 shadow-none transition-shadow duration-300 group-hover/card:shadow-xl group-hover/card:shadow-foreground/5"
      >
        <Image
          src={activity.image}
          alt={activity.alt}
          fill
          sizes="(max-width: 640px) 50vw, 240px"
          className="object-cover transition-transform duration-500 group-hover/card:scale-110"
          style={{ objectPosition: activity.objectPosition }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />
      </div>
      <figcaption className="text-sm font-medium text-muted-foreground transition-colors duration-300 group-hover/card:text-foreground">
        {activity.title}
      </figcaption>
    </motion.figure>
  );
}

export function Activities() {
  return (
    <section className="section-spacing">
      <h2 className="section-title">My activities</h2>
      <div className="group/list grid grid-cols-2 gap-4 sm:grid-cols-3">
        {portfolioContent.activityPhotos.map((activity) => (
          <TiltCard key={activity.title} activity={activity} />
        ))}
      </div>
    </section>
  );
}
