/* eslint-disable tailwindcss/classnames-order */
import { FadeIn } from "@/components/animated/fade-in";
import { Spacer } from "@/components/spacer";

import { ProfessionalFeature } from "./professional-feature";
import { Section } from "./section";

interface FeaturesProps {}

const professionalFeatures = [
  {
    title: "고객의 상황에 가장 적합한 서비스 추천",
    description:
      "헬스케어 서비스에 대한 지식과 접수 상담 기록을 바탕으로 고객 증상에 대해 가장 적절한 의료 서비스를 제안합니다",
    imgSrc:
      "https://sendbird.imgix.net/cms/img_01_2023-06-08-040217_ttxf.png?auto=format,compress&crop=faces&w=680",
  },
  {
    title: "의료 서비스 지식에 기반한 답변",
    description:
      "고객이 궁금해하는 의료 관련 문의에 대해 정확한 정보를 제공합니다",
    imgSrc:
      "https://sendbird.imgix.net/cms/img_01_2023-06-08-040217_ttxf.png?auto=format,compress&crop=faces&w=680",
  },
  {
    title: "운영 방침에 기반한 문의 대응",
    description:
      "서비스 별 운영 정책에 기반해 적절히 고객의 문의에 응대할 수 있습니다",
    imgSrc:
      "https://sendbird.imgix.net/cms/img_01_2023-06-08-040217_ttxf.png?auto=format,compress&crop=faces&w=680",
  },
];
export function Features(props: FeaturesProps) {
  return (
    <Section spotlight>
      <div className="py-12">
        <FadeIn className="text-balance break-keep bg-gradient-to-r from-[#fff] to-[#b4b4b4] bg-clip-text text-center text-2xl font-bold text-transparent tablet:mx-auto tablet:max-w-3xl tablet:text-3xl">
          헬스케어 서비스 고객의 응대 및 상담 그리고 접수와 예약까지 고객과의
          모든 접점에서 만족도와 효율성을 높이세요
        </FadeIn>
      </div>
      <FadeIn className="my-32">
        <div className="flex flex-col items-center justify-between gap-16 tablet:flex-row">
          <header className="flex-1 space-y-4 text-center">
            <h2 className="text-4xl font-bold text-[#ededed]">
              의료 접수 상담
            </h2>
            <p className="text-pretty text-lg tracking-tight text-[#a1a1a1]">
              증상에 대해 물어보며 실시간으로 진단서를 작성하고, 이를 전문
              의료진에게 전달합니다.
            </p>
          </header>
          <div className="relative aspect-1 h-full max-h-[360px] w-full flex-1">
            <div
              className="absolute left-0 top-0 aspect-[inherit] h-full w-full"
              style={{
                background: `url("https://sendbird.imgix.net/cms/img_01_2023-06-08-040217_ttxf.png?auto=format,compress&crop=faces&w=680") center center / cover no-repeat`,
              }}
            ></div>
          </div>
        </div>
      </FadeIn>
      <FadeIn className="my-32">
        <header className="flex-1 space-y-4 py-14 text-center">
          <h2 className="text-4xl font-bold text-[#ededed]">
            전문성 있는 응대
          </h2>
        </header>
        <div className="grid gap-20 tablet:grid-cols-3 tablet:gap-8">
          {professionalFeatures.map((feature) => (
            <ProfessionalFeature key={feature.title} {...feature} />
          ))}
        </div>
      </FadeIn>
      <section className="flex flex-col items-center justify-center gap-14">
        <FadeIn className="space-y-4 text-center">
          <h2 className="text-4xl font-semibold text-[#ededed]">
            로그를 활용한 서비스 개선
          </h2>
          <p className="tracking-tight text-[#a1a1a1]">
            상담 내용과 추천 만족도를 바탕으로 고객의 만족도를 높이기 위한
            차별화된 서비스를 기획할 수 있습니다.
          </p>
        </FadeIn>
        <div className="relative aspect-1 h-full max-h-[360px] w-full max-w-4xl">
          <div
            className="absolute left-0 top-0 aspect-[inherit] h-full w-full"
            style={{
              background: `url("https://static.sendbird.com/docs/ai-chatbot-guide-sendbird-dashboard-bot-logs-overview@2x.png") center top / cover no-repeat`,
            }}
          ></div>
        </div>
      </section>
    </Section>
  );
}
