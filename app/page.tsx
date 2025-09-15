import Link from "next/link";

import { ctaConfigV2 } from "@/config/site";

import { CTA } from "@/components/cta";
import { HomepageHero } from "@/components/homepage/hero";
import { LogoRails } from "@/components/homepage/logo-rails";
import { Products } from "@/components/homepage/products";
import { SkillsAndCompetencies } from "@/components/homepage/skills-and-competencies";
import { TechnicalSafety } from "@/components/homepage/technical-safety";
import { LiquidationAlert } from "@/components/liquidation-alert";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <>
      <LiquidationAlert />
      <HomepageHero />
      <LogoRails />
      <Products />
      <SkillsAndCompetencies />
      <TechnicalSafety />
      <CTA
        mainText={
          <h2 className="text-7 font-extrabold text-secondary-foreground">
            Work with your
            <span className="block">AI associates today</span>
          </h2>
        }
        button={
          <Button className="place-self-start tablet:place-self-auto" asChild>
            <Link href={ctaConfigV2.homepage.href} target="_blank">
              {ctaConfigV2.homepage.label}
            </Link>
          </Button>
        }
      />
    </>
  );
}
