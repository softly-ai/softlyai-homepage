import { ctaConfig, siteConfig } from "@/config/site";

import { FadeIn } from "../animated/fade-in";
import { Product } from "../homepage/product";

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
          title="Clinic Coordinator API"
          description="For Healthcare Service Providers"
          url={ctaConfig.clinicalCoordinator.url}
        />
        <Product
          title="AILookUp"
          description="For Investors"
          url={`${ctaConfig.forInvestor.url}?utm_source=homepage&utm_medium=product&utm_campaign=ai-lookup`}
          external
        />
      </FadeIn>
    </>
  );
}
