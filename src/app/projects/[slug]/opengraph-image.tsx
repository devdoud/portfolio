import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { portfolioContent } from "@/content/portfolio";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Project preview";

export function generateStaticParams() {
  return portfolioContent.projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = portfolioContent.projects.find((p) => p.slug === slug);
  const title = project?.title ?? portfolioContent.name;

  // A project with a cover image shares that image, cropped to 1200x630.
  if (project?.cover) {
    const file = await readFile(join(process.cwd(), "public", project.cover.src));
    const dataUrl = `data:image/png;base64,${file.toString("base64")}`;
    return new ImageResponse(
      (
        <div style={{ width: "100%", height: "100%", display: "flex" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={dataUrl}
            alt={project.cover.alt}
            width={size.width}
            height={size.height}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      ),
      size
    );
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0B0F1A",
          color: "#F4F4F5",
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: 3, color: "#7C9BFF", textTransform: "uppercase" }}>
          {project ? `${project.categories.join(" / ")} · ${project.year}` : portfolioContent.role}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05 }}>{title}</div>
          {project && (
            <div style={{ fontSize: 32, lineHeight: 1.4, color: "#A1A1AA", maxWidth: 980 }}>
              {project.description}
            </div>
          )}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#A1A1AA" }}>
          <span>{project?.stack?.slice(0, 4).join(" · ")}</span>
          <span style={{ color: "#F4F4F5" }}>{portfolioContent.siteName}</span>
        </div>
      </div>
    ),
    size
  );
}
