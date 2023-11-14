import technicalFeatures from "@/fixtures/technical-features";

import { cn } from "@/lib/utils";

import { FadeIn } from "@/components/animated/fade-in";
import { FeatureCard } from "@/components/feature-card";

interface TechnicalFeaturesProps {}

export function TechnicalFeatures(props: TechnicalFeaturesProps) {
  return (
    <FadeIn className="container space-y-12 py-[100px] desktop:space-y-20 desktop:py-[140px]">
      <FadeIn>
        <h2 className="text-center text-3xl font-semibold text-zinc-300 desktop:text-[40px]">
          Technical Features
        </h2>
      </FadeIn>
      <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
        {technicalFeatures.map((feature, index) => (
          <FadeIn
            delay={0.05 * index}
            key={feature.value.replace(/\s+/g, "-").toLowerCase()}
          >
            <FeatureCard
              className={cn(
                "",
                index === 2 && "tablet:col-span-2 desktop:col-span-1",
              )}
              {...feature}
            />
          </FadeIn>
        ))}
      </div>
    </FadeIn>
  );
}
