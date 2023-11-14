import { FeatureCard } from "@/components/feature-card";
import { GradientSectionBorder } from "@/components/home/gradient-section-border";
import { HomepageHero } from "@/components/home/hero";
import { SoftlyProducts } from "@/components/home/softly-products";
import { TrustedBy } from "@/components/home/trusted-by";

export default function Home() {
  return (
    <>
      <HomepageHero />
      <GradientSectionBorder>
        <SoftlyProducts />
      </GradientSectionBorder>
      <TrustedBy />
      <section className="container space-y-12 py-[100px] desktop:space-y-20 desktop:py-[140px]">
        <header>
          <h2 className="text-center text-3xl font-semibold text-zinc-300 desktop:text-[40px]">
            Technical Features
          </h2>
        </header>
        <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
          <FeatureCard
            icon="fileCheckc2"
            value="Information Retrieval"
            description="주어진 질문에 대해 정확한 답변을 생성할 수 있게 만들어주는 근거 정보를 잘 찾습니다. 
투자 도메인, 세일즈 도메인에서의 정보 검색은 OpenAI knowledge retrieval 보다 1.5배 정확도가 높습니다."
          />
          <FeatureCard
            icon="listEnd"
            value="Action Planning"
            description="사용자의 어려운 질문에도 답변하기 위해 스스로 계획을 세우고 실행할 수 있습니다. 단순 요약, 번역을 요청하는 질문 뿐만 아니라 복잡한 추론을 요구하는 질문에 대해서도 정확한 답변을 생성합니다."
          />
          <FeatureCard
            className="tablet:col-span-2 desktop:col-span-1"
            icon="listEnd"
            value="Less Hallucination"
            description="사용자가 제공한 양질의 정보를 기반으로 답변하기 때문에 도메인, 고객사, 사용자별로 정확한 답변을 생성할 수 있습니다. 정확한 답변을 생성하기에 충분한 근거가 부족한 경우, 모른다는 답변을 생성할 수 있습니다."
          />
        </div>
      </section>
    </>
  );
}
