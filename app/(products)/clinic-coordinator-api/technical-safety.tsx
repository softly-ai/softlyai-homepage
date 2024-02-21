import { cn } from "@/lib/utils";

import { FadeIn } from "@/components/animated/fade-in";
import { Icons } from "@/components/ui/icons";

import { Section } from "./section";

interface TechnicalSafetyProps {}

const techincalBenefits = [
  {
    title: "안전한 데이터 관리",
    description:
      "AWS 보안 기술 적용, ISO 27001 인증 등을 통해 안전하게 고객사 데이터를 관리합니다.",
    icon: <Icons.shield />,
  },
  {
    title: "전문적인 기술 지원",
    description:
      "원활한 API 사용을 위해 AI 전담 엔지니어를 배정하고, 관련 문의 대응 및 기술을 지원합니다.",
    icon: <Icons.excellence />,
  },
];

export function TechnicalSafety(props: TechnicalSafetyProps) {
  return (
    <Section>
      <FadeIn>
        <p className="pb-12 text-center font-semibold tracking-widest text-[#a1a1a1]">
          AI 전문가가 지원하는 즉각적이고 안정적인 메시징 경험
        </p>
      </FadeIn>
      <div className="grid gap-6 tablet:grid-cols-2">
        {techincalBenefits.map((benefit, index) => (
          <FadeIn
            delay={0.05 * (index + 1)}
            key={benefit.title}
            className="relative flex w-full flex-col overflow-hidden rounded-lg border border-[#333] bg-[#000000] transition hover:shadow-[0_0_60px_-15px_hsla(219,91%,60%,0.2)]"
          >
            <div aria-hidden="true" className="resources_stroke" />
            <div className="p-5 tablet:p-10">
              <div
                className={cn(
                  "techbenefit-icon-border relative mb-6 flex h-12 w-12 items-center justify-center rounded bg-black",
                )}
              >
                {benefit.icon}
              </div>
              <div className="relative z-10 flex max-w-md flex-col gap-2 tablet:max-w-lg">
                <h3 className="text-lg font-bold text-[#ededed] tablet:text-2xl">
                  {benefit.title}
                </h3>
                <p className="text-pretty break-keep text-sm text-[#a1a1a1] tablet:text-base">
                  {benefit.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
