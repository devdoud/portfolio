import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { portfolioContent } from "@/content/portfolio";

export const alt = `${portfolioContent.name} — ${portfolioContent.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/pro.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: 80,
          background: "#0B0F1A",
          color: "#F4F4F5",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 28 }}>
          <div style={{ fontSize: 24, letterSpacing: 3, color: "#7C9BFF", textTransform: "uppercase" }}>
            {portfolioContent.role}
          </div>
          <div style={{ fontSize: 66, lineHeight: 1.08, fontWeight: 600, letterSpacing: -1.5 }}>
            I turn rough ideas into clean, useful products.
          </div>
          <div style={{ display: "flex", gap: 16, fontSize: 28, color: "#A1A1AA" }}>
            <span style={{ color: "#F4F4F5" }}>{portfolioContent.name}</span>
            <span>·</span>
            <span>{portfolioContent.siteName}</span>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          alt=""
          width={300}
          height={375}
          style={{ borderRadius: 28, objectFit: "cover", objectPosition: "top" }}
        />
      </div>
    ),
    size
  );
}
