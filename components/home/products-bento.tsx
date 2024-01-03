import { ctaConfig, utmConfig } from "@/config/site";

import { objToQueryString } from "@/lib/utils";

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
          title="AI LookUp"
          description="For Investors"
          url={
            ctaConfig.forInvestor.url +
            objToQueryString(utmConfig.aiLookup.productBento)
          }
          external
        />
        <Product
          title="AI Chat API"
          description="For CRM Specialists"
          url={ctaConfig.forCRM.url}
        />
      </FadeIn>
    </>
  );
}
