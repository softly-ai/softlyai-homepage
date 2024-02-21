import { cn } from "@/lib/utils";

import { FadeIn } from "@/components/animated/fade-in";
import { Spacer } from "@/components/spacer";
import { Icons } from "@/components/ui/icons";

import { BentoCard } from "./bento-card";
import { Section } from "./section";

interface UsedByProps {}

const usedBy = [
  {
    title: "A 모바일 심리상담 플랫폼",
    description: "고객 n만명 국내 최대 멘탈헤어케어 서비스",
    icon: <Icons.brain />,
  },
  {
    title: "B 동물병원 SaaS",
    description: "고객사 N개 보유중인 수의사 플랫폼 서비스",
    icon: <Icons.paw />,
  },
];
export function UsedBy(props: UsedByProps) {
  return (
    <Section spotlight>
      <FadeIn className="py-12">
        <h2 className="break-keep bg-gradient-to-r from-[#fff] to-[#b4b4b4] bg-clip-text text-center text-2xl font-bold text-transparent tablet:mx-auto tablet:max-w-4xl tablet:text-3xl">
          여러 헬스케어 서비스에서 채용했어요
        </h2>
      </FadeIn>
      <div className="grid gap-10 tablet:grid-cols-2">
        {usedBy.map((company) => (
          <FadeIn
            noVertical
            key={company.title}
            className="relative flex w-full flex-col overflow-hidden rounded-lg border border-[#333] bg-[#000000] transition hover:shadow-[0_0_60px_-15px_hsla(219,91%,60%,0.2)]"
          >
            <div aria-hidden="true" className="resources_stroke" />
            <div className="p-5 tablet:p-10">
              <div
                className={cn(
                  "techbenefit-icon-border relative mb-6 flex h-12 w-12 items-center justify-center rounded bg-black",
                )}
              >
                {company.icon}
              </div>
              <div className="relative z-10 flex max-w-md flex-col gap-2 tablet:max-w-lg">
                <h3 className="text-lg font-bold text-[#ededed] tablet:text-2xl">
                  {company.title}
                </h3>
                <p className="text-pretty break-keep text-sm text-[#a1a1a1] tablet:text-base">
                  {company.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
