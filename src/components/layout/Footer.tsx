import { portfolioContent } from "@/content/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border/80">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-2 px-5 py-6 text-sm text-muted-foreground sm:px-6">
        <p className="text-foreground">{portfolioContent.siteName}</p>
        <p>Copyright © 2026 {portfolioContent.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
