import { Metadata } from "next";
import Link from "next/link";

import { ctaConfig, ctaConfigV2 } from "@/config/site";

import { AboutHero } from "@/components/about/hero";
import { News } from "@/components/about/news";
import { Publications } from "@/components/about/publications";
import { Values } from "@/components/about/values";
import { CTA } from "@/components/cta";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description: "We help people focus on what matters the most.",
};

export default function Page() {
  return (
    <>
      <AboutHero />
      <Values />
      <Publications />
      <News />
      <section className="container py-12 pb-[120px] tablet:pb-[140px] tablet:pt-[92px] ">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-[#f2f2f2] px-20 py-14 tablet:flex-row tablet:gap-0 tablet:px-40 tablet:py-[108px]">
          <h2 className="max-w-lg text-pretty text-2xl font-bold leading-10 tracking-tighter tablet:text-[32px]">
            We are always looking for people to join our team
          </h2>
          <Button
            size="lg"
            className="h-auto rounded-full px-4 py-2 text-lg font-semibold tablet:px-7 tablet:py-4 tablet:text-xl"
            asChild
          >
            <Link target="_blank" href={ctaConfigV2.career.href}>
              {ctaConfigV2.career.buttonText}
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
