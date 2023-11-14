import { ctaConfig } from "@/config/site";

import { FadeIn } from "../animated/fade-in";
import { Product } from "../product";

export function FeaturesBento({ header }: { header: string }) {
  return (
    <>
      <FadeIn>
        <h2 className="text-center text-3xl font-semibold text-zinc-300 desktop:text-[40px]">
          {header}
        </h2>
      </FadeIn>
      <FadeIn delay={0.3} className="grid grid-cols-1 gap-6 tablet:grid-cols-2">
        <Product
          title="AI.LookUp"
          description="For Investors"
          comingSoon
          url={ctaConfig.forInvestor.url}
          external
        />
        <Product
          title="AI.Chat API"
          description="For CRM Specialists"
          url={ctaConfig.forCRM.url}
        />
      </FadeIn>
    </>
  );
}
