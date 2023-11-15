import { FadeIn } from "@/components/animated/fade-in";
import { UseCaseItem } from "@/components/products/ai-chat/use-case-item";

interface UseCasesProps {}

export function UseCases(props: UseCasesProps) {
  return (
    <FadeIn noVertical>
      <div className="container pt-20 desktop:pt-[140px]">
        <FadeIn delay={0.1} noVertical>
          <h2 className="mb-12 text-center text-3xl font-semibold text-zinc-300 desktop:mb-20 desktop:text-[40px]">
            Use Case
          </h2>
        </FadeIn>
        <FadeIn delay={0.2} noVertical>
          <UseCaseItem index={1} title="블로그와 FAQ 를 참조한 답변" />
          <UseCaseItem index={2} title="CRM 담당자와 미팅 일정 예약" />
          <UseCaseItem index={3} title="제품 소개와 시연" />
        </FadeIn>
      </div>
    </FadeIn>
  );
}
