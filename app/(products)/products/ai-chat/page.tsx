import { ctaConfig } from "@/config/site";

import { CTA } from "@/components/cta";
import { AIChatFAQ } from "@/components/products/ai-chat/faq";
import { AIChatHero } from "@/components/products/ai-chat/hero";
import { UseCases } from "@/components/products/ai-chat/use-cases";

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
