import { Section } from "@/components/section";

interface TechnicalSafetyProps {}

export function TechnicalSafety(props: TechnicalSafetyProps) {
  return (
    <Section className="container">
      <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-secondary p-8 tablet:flex-row tablet:items-center tablet:gap-6 tablet:px-[120px] tablet:py-20">
        <div className="flex max-w-[429px] flex-col gap-6">
          <h2 className="text-headline3 font-extrabold tracking-[-0.6px] text-card-foreground">
            Enterprise-ready
            <span className="block"> comliance</span>
          </h2>
          {/* eslint-disable-next-line tailwindcss/no-contradicting-classname */}
          <p className="font-kr text-sm font-normal tracking-[-0.05px] text-secondary-foreground">
            SoftlyAI는 IOS 27001, SOC2, HIPAA를 준수합니다. AWS 클라우드 보안
            기술을 적용하여 고객의 데이터를 안전하게 보호하며, 어떤 경우에도 제
            3자와 데이터가 공유되지 않습니다.
          </p>
        </div>
        <div className="relative aspect-square h-20 w-full">
          <div
            className="absolute left-0 top-0 aspect-[inherit] h-20 w-full rounded-xl"
            style={{
              background: `url(/images/technical-safety.svg) center center / contain no-repeat`,
            }}
          ></div>
        </div>
      </div>
    </Section>
  );
}
