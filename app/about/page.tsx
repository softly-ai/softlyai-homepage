import Link from "next/link";

import { ctaConfig } from "@/config/site";

import { AboutHero } from "@/components/about/hero";
import { News } from "@/components/about/news";
import { Publications } from "@/components/about/publications";
import { Values } from "@/components/about/values";
import { CTA } from "@/components/cta";

export default function Page() {
  return (
    <>
      <AboutHero />
      <Values />
      <Publications />
      <News />
      <CTA
        ctaText={ctaConfig.career.ctaText}
        url={ctaConfig.career.url}
        buttonText={ctaConfig.career.buttonText}
        external={true}
      />
      <div className="h-[120px]" />
    </>
  );
}
