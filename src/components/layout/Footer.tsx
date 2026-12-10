import { portfolioContent } from "@/content/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border/80">
      <div className="page-container flex flex-col gap-2 py-6 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <p className="font-mono text-foreground">{portfolioContent.siteName}</p>
        <p>Copyright © 2026 {portfolioContent.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
