import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { portfolioContent } from "@/content/portfolio";
import { siteUrl } from "@/lib/site";

const siteTitle = `${portfolioContent.name} — ${portfolioContent.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: portfolioContent.bio,
  alternates: { canonical: "/" },
  authors: [{ name: portfolioContent.fullName, url: siteUrl }],
  openGraph: {
    title: siteTitle,
    description: portfolioContent.bio,
    type: "website",
    url: "/",
    siteName: portfolioContent.siteName,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: portfolioContent.bio,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolioContent.fullName,
  alternateName: portfolioContent.name,
  jobTitle: portfolioContent.role,
  description: portfolioContent.bio,
  url: siteUrl,
  email: `mailto:${portfolioContent.email}`,
  address: { "@type": "PostalAddress", addressCountry: "BJ" },
  sameAs: portfolioContent.socials.map((social) => social.href),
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
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-background"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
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
