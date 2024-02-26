import Link from "next/link";

import { ctaConfigV2 } from "@/config/site";

import { Button } from "../ui/button";

interface CTAProps {}

export function CTA(props: CTAProps) {
  return (
    <section className="container py-12 pb-[120px] tablet:pb-[140px] tablet:pt-[92px] ">
      <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-[#f2f2f2] px-20 py-14 tablet:flex-row tablet:gap-0 tablet:px-40 tablet:py-[108px]">
        <h2 className="max-w-lg text-pretty text-2xl font-bold leading-10 tracking-tighter tablet:text-[32px]">
          지금 바로 AI 병원코디네이터를 채용해보세요
        </h2>

        <Button
          size="lg"
          className="h-auto rounded-full px-4 py-2 text-lg font-semibold tablet:px-7 tablet:py-4 tablet:text-xl"
          asChild
        >
          <Link target="_blank" href={ctaConfigV2.homepage.href}>
            {ctaConfigV2.homepage.label}
          </Link>
        </Button>
      </div>
    </section>
  );
}
