import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";

import "@/app/globals.css";

import { siteConfig } from "@/config/site";

import { cn } from "@/lib/utils";

import { Analytics } from "@/components/analytics";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { TailwindIndicator } from "@/components/ui/tailwind-indicator";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  alternates: { canonical: "/" },
  verification: {
    google: siteConfig.verifications.google,
  },
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "SoftlyAI",
    "소프트리에이아이",
    "AI",
    "Chatbot API",
    "AI Search API",
    "Finance GPT",
    "AILookUp",
    "AI Clinic Coordinator",
  ],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    images: "/og.png",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [`${siteConfig.url}/og.png`],
    creator: "@SoftlyAI",
  },
  manifest: `${siteConfig.url}/site.webmanifest`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body
        className={cn(
          GeistSans.variable,
          GeistMono.variable,
          "bg-white font-sans antialiased",
        )}
      >
        <SiteHeader />
        {/* <main className="flex-1">{children}</main> */}
        <SiteFooter />
        <TailwindIndicator />
        <Analytics />
      </body>
    </html>
  );
}
