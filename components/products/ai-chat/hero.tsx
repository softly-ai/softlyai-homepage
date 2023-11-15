import Link from "next/link";

import { ctaConfig } from "@/config/site";

import { FadeIn } from "@/components/animated/fade-in";
import { APIDemo } from "@/components/products/ai-chat/api-demo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface AIChatHeroProps {}

export function AIChatHero(props: AIChatHeroProps) {
  return (
    <section className="bg-black">
      <FadeIn
        noVertical
        className="container flex flex-col gap-20 pb-20 pt-[140px] tablet:flex-row tablet:items-center tablet:justify-between tablet:gap-[60px] desktop:pb-[140px] desktop:pt-[200px]"
      >
        <div className="flex-1 space-y-7">
          <FadeIn noVertical delay={0.05}>
            <Badge className="!bg-[#1f1f21]/70 px-5 py-2.5 text-sm font-normal text-zinc-300 hover:bg-[#1f1f21]/70">
              AI.Chat API
            </Badge>
          </FadeIn>
          <FadeIn noVertical delay={0.15}>
            <h2 className="break-keep text-4xl font-semibold leading-snug desktop:text-[56px]">
              Build in-app <br />
              <span className="text-yellow-400">AI CRM Assistant</span>
            </h2>
          </FadeIn>
          <FadeIn noVertical delay={0.2}>
            <p className="break-keep text-sm leading-6 text-zinc-100">
              24/7 딜레이없이 고객을 응대하는 AI 챗봇을 통해 더 많은 구매 고객을
              확보하세요
            </p>
          </FadeIn>
          <FadeIn noVertical delay={0.25}>
            <Button asChild className="text-base font-semibold">
              <Link href={ctaConfig.homepage.url} target="_blank">
                Start free trial
              </Link>
            </Button>
          </FadeIn>
        </div>
        <FadeIn className="flex-1" noVertical delay={0.3}>
          <APIDemo />
        </FadeIn>
      </FadeIn>
    </section>
  );
}
