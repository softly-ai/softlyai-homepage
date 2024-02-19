import { Metadata } from "next";

import { ctaConfig } from "@/config/site";

import { CTA } from "@/components/cta";
import { AIChatFAQ } from "@/components/products/ai-chat/faq";
import { AIChatHero } from "@/components/products/ai-chat/hero";
import { UseCases } from "@/components/products/ai-chat/use-cases";

export const metadata: Metadata = {
  title: "AI Chat",
  description:
    "잠재 고객 문의를 실시간으로 정확하게 대응하여 구매 고객으로 전환하는 일, 이제 AI가 도와드려요!",
};

export default function Page() {
  return (
    <>
      <AIChatHero />
      <UseCases />
      <AIChatFAQ />
      <CTA
        ctaText={ctaConfig.homepage.ctaText}
        url={ctaConfig.homepage.url}
        buttonText={ctaConfig.homepage.buttonText}
        external={true}
      />
      <div className="h-[120px]" />
    </>
  );
}
