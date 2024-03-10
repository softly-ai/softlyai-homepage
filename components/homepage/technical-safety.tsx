import Image from "next/image";

import { cn } from "@/lib/utils";

import { Section } from "@/components/section";

interface TechnicalSafetyProps {}

export function TechnicalSafety(props: TechnicalSafetyProps) {
  return (
    <Section className="container">
      <div className="flex flex-col gap-6 rounded-3xl bg-secondary px-8 py-14 tablet:flex-row tablet:items-center tablet:justify-between tablet:px-[120px] tablet:py-20">
        <div className="flex flex-col gap-6 tablet:max-w-[422px]">
          <h2 className="text-2xl font-extrabold tracking-[-0.6px] text-card-foreground">
            Enterprise-ready
            <span className="block">compliance</span>
          </h2>
          <p className="text-pretty font-kr text-sm tracking-[-0.05px] text-secondary-foreground">
            SoftlyAI는 ISO 27001을 준수합니다. AWS 클라우드 보안 기술을 적용하여
            고객의 데이터를 안전하게 보호하며, 어떤 경우에도 제 3자와 데이터가
            공유되지 않습니다.
          </p>
        </div>
        <div className="relative mx-auto h-[88px] w-[224px] tablet:mx-0">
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
