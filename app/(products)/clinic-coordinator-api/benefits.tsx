import { Spacer } from "@/components/spacer";

import { BentoCard } from "./bento-card";

interface BenefitsProps {}

export function Benefits(props: BenefitsProps) {
  return (
    <section>
      <Spacer />
      <div className="py-12">
        <h2 className="break-keep bg-gradient-to-r from-[#fff] to-[#b4b4b4] bg-clip-text text-center text-2xl font-bold  text-transparent">
          안전한 AI 의료 코디네이터로 헬스케어 서비스의 경험을 혁신하세요
        </h2>
      </div>
      <div className="space-y-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <BentoCard
            title="서비스 전환율 개선"
            description="헬스케어 서비스를 필요로 하는 고객과의 실시간 접수 상담을 통해 고객의 문제를 깊이있게 파악하고, 이를 해결하기 위한 가장 좋은 서비스 내 기능을 추천합니다."
            imgSrc=""
          />
          <BentoCard
            title="고객 만족도 향상"
            description="즉각적인 대응이 필요한 긴급상황과 새벽시간에 발생하는 문의사항에도 대기없이 양질의 의료 접수 상담 서비스를 제공합니다."
            imgSrc=""
          />
        </div>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <BentoCard
            title="생산성 향상"
            description="챗봇이 진료 상담에 대응해 전문 의료인이 고객 응대에 소요하는 시간과 비용을 절약할 수 있습니다."
            imgSrc=""
          />
          <BentoCard
            title="전문성 있는 답변"
            description="전문가가 검증한 의학 지식을 바탕으로 신뢰도 있는 진료 상담을 진행합니다."
            imgSrc=""
          />
        </div>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <BentoCard
            title="안전한 데이터 관리와 기술 지원"
            description="AWS 보안 기술 적용, ISO 27001 인증 등을 통해 안전하게 고객사 데이터를 관리합니다. 또한 원활한 API 사용을 위해 AI 전담 엔지니어를 배정하고, 관련 문의 대응 및 기술을 지원합니다."
            imgSrc=""
          />
        </div>
      </div>
    </section>
  );
}
