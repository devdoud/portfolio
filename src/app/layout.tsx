import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { portfolioContent } from "@/content/portfolio";

const siteTitle = `${portfolioContent.name} — ${portfolioContent.role}`;

export const metadata: Metadata = {
  title: siteTitle,
  description: portfolioContent.bio,
  openGraph: {
    title: siteTitle,
    description: portfolioContent.bio,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: portfolioContent.bio,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          GeistSans.className,
          GeistSans.variable,
          GeistMono.variable,
          "min-h-screen bg-background font-sans antialiased"
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
