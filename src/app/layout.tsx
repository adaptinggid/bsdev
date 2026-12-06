import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { getSiteUrl, siteConfig } from "@/lib/config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: `${siteConfig.name} | Learn, build and contribute`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: ["Bitcoin development", "Africa", "student developers", "open source", "learning pathways", "Bitcoin education"],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name}: Learn Bitcoin. Build What Matters. Contribute to Open Source.`,
    description: siteConfig.description,
    locale: "en",
  },
  twitter: { card: "summary_large_image", title: `${siteConfig.name}`, description: siteConfig.description },
};

export const viewport: Viewport = { themeColor: "#F5EFE3", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-secondary focus:px-4 focus:py-2 focus:text-secondary-foreground">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
