import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "@/app/globals.css";

import { siteConfig } from "@/config/site";

import { cn } from "@/lib/utils";

import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { TailwindIndicator } from "@/components/ui/tailwind-indicator";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  alternates: { canonical: "/" },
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
  ],
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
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
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={cn(
          inter.className,
          "flex min-h-screen flex-col bg-[#131315] antialiased",
        )}
      >
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <TailwindIndicator />
      </body>
    </html>
  );
}
