import { FadeIn } from "@/components/animated/fade-in";

import { ProductionIntroductionAndDemo } from "./product-introduction-and-demo";
import { ReserveMeetingWithCRMDemo } from "./reserve-meeting-with-crm-demo";
import { ResponseWithReferenceDemo } from "./response-with-reference-demo";

interface UseCasesProps {}

export function UseCases(props: UseCasesProps) {
  return (
    <FadeIn noVertical>
      <div className="container pt-20 desktop:pt-[140px]">
        <FadeIn delay={0.15} noVertical>
          <h2 className="mb-12 text-center text-3xl font-semibold text-zinc-300 desktop:mb-20 desktop:text-[40px]">
            Use Case
          </h2>
        </FadeIn>
        <div>
          <ResponseWithReferenceDemo />
          <ReserveMeetingWithCRMDemo />
          <ProductionIntroductionAndDemo />
        </div>
      </div>
    </FadeIn>
  );
}
