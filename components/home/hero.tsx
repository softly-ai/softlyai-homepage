import Link from "next/link";

import { ctaConfig, utmConfig } from "@/config/site";

import { objToQueryString } from "@/lib/utils";

import { FadeIn } from "@/components/animated/fade-in";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";

interface HomepageHeroProps {}

export function HomepageHero(props: HomepageHeroProps) {
  return (
    <section className="bg-homepage-hero bg-cover bg-center">
      <FadeIn noVertical>
        <div className="container space-y-11 py-40 text-center desktop:space-y-14 desktop:py-[245px]">
          <FadeIn
            className="inline-flex rounded-full border border-zinc-800/50 bg-zinc-900/70 px-5 py-2.5 "
            delay={0.15}
          >
            <p className="text-sm leading-[14px] text-zinc-300">
              x 1.5 better than{" "}
              <span className="text-yellow-300/90">OpenAI</span> !
            </p>
          </FadeIn>
          <FadeIn
            className="text-box flex flex-col gap-6 desktop:gap-8"
            delay={0.3}
          >
            <h2 className="text-5xl font-bold text-white desktop:text-7xl">
              We build <br />
              <span className="text-yellow-400">AI Junior Employees</span>
            </h2>
            <p className="text-base leading-6 text-zinc-200 desktop:text-xl desktop:leading-7">
              Start an information-intensive and engaging conversation <br />{" "}
              with your custom AI
            </p>
          </FadeIn>
          <FadeIn
            className="button-box flex flex-col items-center justify-center gap-3 tablet:flex-row"
            delay={0.5}
          >
            <Button
              asChild
              className="group w-[240px] bg-zinc-800 text-base font-medium text-zinc-200 hover:bg-zinc-800/80 desktop:text-lg"
            >
              <Link
                href={
                  ctaConfig.forInvestor.url +
                  objToQueryString(utmConfig.aiLookup.hero)
                }
                target={ctaConfig.forInvestor.external ? "_blank" : "_self"}
              >
                For Investors{" "}
                <Icons.arrowRight className="h-4 w-4 translate-x-2  text-zinc-400 transition-transform group-hover:translate-x-3 group-active:translate-x-2.5" />
              </Link>
            </Button>
            <Button
              asChild
              className="group w-[240px] bg-zinc-800 text-base font-medium text-zinc-200 hover:bg-zinc-800/80 desktop:text-lg"
            >
              <Link
                href={ctaConfig.forCRM.url}
                target={ctaConfig.forCRM.external ? "_blank" : "_self"}
              >
                For CRM Specialists{" "}
                <Icons.arrowRight className="h-4 w-4 translate-x-2  text-zinc-400 transition-transform group-hover:translate-x-3 group-active:translate-x-2.5" />
              </Link>
            </Button>
          </FadeIn>
        </div>
      </FadeIn>
    </section>
  );
}
