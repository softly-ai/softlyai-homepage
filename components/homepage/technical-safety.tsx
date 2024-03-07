import Image from "next/image";

import { Section } from "@/components/section";

interface TechnicalSafetyProps {}

export function TechnicalSafety(props: TechnicalSafetyProps) {
  return (
    <Section className="container">
      <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-secondary p-8 tablet:flex-row tablet:items-center tablet:gap-6 tablet:px-[120px] tablet:py-20">
        <div className="flex w-full max-w-[429px] flex-col gap-6">
          <h2 className="text-headline3 font-extrabold text-card-foreground">
            Enterprise-ready
            <span className="block"> comliance</span>
          </h2>
          <p className="font-kr text-sm font-normal tracking-[-0.05px] text-secondary-foreground">
            SoftlyAI는 IOS 27001, SOC2, HIPAA를 준수합니다. AWS 클라우드 보안
            기술을 적용하여 고객의 데이터를 안전하게 보호하며, 어떤 경우에도 제
            3자와 데이터가 공유되지 않습니다.
          </p>
        </div>
        <div className="relative h-[88px] w-[221px]">
          <Image
            fill
            src="/images/technical-safety.svg"
            alt="ISO 27001 Certification"
          />
        </div>
      </div>
    </Section>
  );
}
