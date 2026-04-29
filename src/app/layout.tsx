import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { portfolioContent } from "@/content/portfolio";

export const metadata: Metadata = {
  title: `${portfolioContent.name} - ${portfolioContent.role}`,
  description: portfolioContent.bio,
  openGraph: {
    title: `${portfolioContent.name} - ${portfolioContent.role}`,
    description: portfolioContent.bio,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioContent.name} - ${portfolioContent.role}`,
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
