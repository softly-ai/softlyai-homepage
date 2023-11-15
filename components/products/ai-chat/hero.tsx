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
        className="container flex flex-col gap-20 py-[140px] tablet:flex-row tablet:items-center tablet:justify-between tablet:gap-[60px]"
      >
        <div className="flex-1 space-y-7">
          <FadeIn noVertical delay={0.05}>
            <Badge className="bg-[#1f1f21]/70 px-5 py-2.5 text-sm font-normal text-zinc-300 hover:bg-[#1f1f21]/70">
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
              잠재 고객 문의를 실시간으로 정확하게 대응하여 구매 고객으로
              전환하는 일, 이제 AI가 도와드려요
            </p>
          </FadeIn>
          <FadeIn noVertical delay={0.25}>
            <Button asChild className="font-semibold">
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
