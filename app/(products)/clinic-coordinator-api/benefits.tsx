import { cn } from "@/lib/utils";

import { FadeIn } from "@/components/animated/fade-in";
import { Spacer } from "@/components/spacer";

import { Benefit } from "./benefit";
import { BentoCard } from "./bento-card";
import { Section } from "./section";

interface BenefitsProps {}

const cxBenenfit = [
  {
    title: "고객 만족도 향상",
    description:
      "즉각적인 대응이 필요한 긴급상황과 새벽시간에 발생하는 문의사항에도 대기없이 양질의 의료 접수 상담 서비스를 제공합니다.",
    imgSrc:
      "https://sendbird.imgix.net/cms/img_01_2023-06-08-040217_ttxf.png?auto=format,compress&crop=faces&w=680",
  },
  {
    title: "서비스 전환율 개선",
    description:
      "헬스케어 서비스를 필요로 하는 고객과의 실시간 접수 상담을 통해 고객의 문제를 깊이있게 파악하고, 이를 해결하기 위한 가장 좋은 서비스 내 기능을 추천합니다.",
    imgSrc:
      "https://sendbird.imgix.net/cms/img_01_2023-06-08-040217_ttxf.png?auto=format,compress&crop=faces&w=680",
  },
];
const performanceBenefit = [
  {
    title: "전문성 있는 답변",
    description:
      "즉각적인 대응이 필요한 긴급상황과 새벽시간에 발생하는 문의사항에도 대기없이 양질의 의료 접수 상담 서비스를 제공합니다.",
    imgSrc:
      "https://sendbird.imgix.net/cms/img_01_2023-06-08-040217_ttxf.png?auto=format,compress&crop=faces&w=680",
  },
  {
    title: "생산성 향상",
    description:
      "전문가가 검증한 의학 지식을 바탕으로 신뢰도 있는 진료 상담을 진행합니다",
    imgSrc:
      "https://sendbird.imgix.net/cms/img_01_2023-06-08-040217_ttxf.png?auto=format,compress&crop=faces&w=680",
  },
];

export function Benefits(props: BenefitsProps) {
  return (
    <Section spotlight>
      <FadeIn className="py-12">
        <p className="break-keep py-4 text-center text-sm font-bold text-[#a1a1a1] tablet:mx-auto tablet:max-w-4xl tablet:text-xl">
          안전한 AI 의료 코디네이터로
        </p>
        <h2 className="break-keep bg-gradient-to-r from-[#fff] to-[#b4b4b4] bg-clip-text text-center text-2xl font-bold text-transparent tablet:mx-auto tablet:max-w-4xl tablet:text-5xl">
          헬스케어 서비스의 경험을 혁신하세요
        </h2>
      </FadeIn>
      <Spacer className="h-[75px]" />
      <div className="grid gap-6 tablet:grid-cols-11">
        {cxBenenfit.map((b, index) => (
          <BentoCard
            key={b.title}
            className={cn(
              "col-span-full",
              index % 2 === 0 ? "tablet:col-span-5" : "tablet:col-span-6",
            )}
            {...b}
          />
        ))}
        {performanceBenefit.map((b, index) => (
          <BentoCard
            key={b.title}
            className={cn(
              index % 2 === 0 ? "tablet:col-span-6" : "tablet:col-span-5",
            )}
            {...b}
          />
        ))}
      </div>
    </Section>
  );
}
