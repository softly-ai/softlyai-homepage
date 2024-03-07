import Link from "next/link";

import { ctaConfigV2 } from "@/config/site";

import { CTA } from "@/components/cta";
import { HomepageHero } from "@/components/homepage/hero";
import { LogoRails } from "@/components/homepage/logo-rails";
import { Products } from "@/components/homepage/products";
import { SkillsAndCompetencies } from "@/components/homepage/skills-and-competencies";
import { TechnicalSafety } from "@/components/homepage/technical-safety";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <>
      <HomepageHero />
      <LogoRails />
      <Products />
      <SkillsAndCompetencies />
      <TechnicalSafety />
      <CTA
        mainText={
          <h2 className="text-headline5 font-extrabold tracking-[-1.5px] text-[#f1f1f1]">
            Work with your
            <span className="block">AI associates today</span>
          </h2>
        }
        button={
          <Button
            size="sm"
            className="place-self-start font-semibold tablet:place-self-auto"
            asChild
          >
            <Link href={ctaConfigV2.homepage.href} target="_blank">
              {ctaConfigV2.homepage.label}
            </Link>
          </Button>
        }
      />
    </>
  );
}
