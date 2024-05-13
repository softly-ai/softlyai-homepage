import Image from "next/image";

import { Section } from "@/components/section";

interface TechnicalSafetyProps {}

export function TechnicalSafety(props: TechnicalSafetyProps) {
  return (
    <Section className="container">
      <div className="flex flex-col gap-5 rounded-[24px] bg-secondary-100/70 px-7 py-8 desktop:flex-row desktop:items-center desktop:justify-between desktop:px-13 desktop:py-11">
        <div className="flex flex-col gap-5 desktop:max-w-[422px]">
          <h2 className="text-6 font-extrabold text-foreground">
            Enterprise-ready
            <span className="block">compliance</span>
          </h2>
          <p className="text-pretty text-2 font-regular text-muted-foreground">
            SoftlyAI는 ISO 27001을 준수합니다. AWS 클라우드 보안 기술을 적용하여
            고객의 데이터를 안전하게 보호하며, 어떤 경우에도 제 3자와 데이터가
            공유되지 않습니다.
          </p>
        </div>
        <div>
          <div className="relative mx-auto h-[88px] w-[224px] desktop:mx-0">
            <Image
              fill
              src="/images/technical-safety.png"
              alt="ISO 27001 Certification"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
