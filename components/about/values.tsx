import value from "@/fixtures/value";

import { cn } from "@/lib/utils";

import { FadeIn } from "@/components/animated/fade-in";
import { ValueCard } from "@/components/value-card";

interface ValuesProps {}

export function Values(props: ValuesProps) {
  return (
    <FadeIn className="container space-y-12 py-[100px] desktop:space-y-20 desktop:py-[140px]">
      <FadeIn>
        <h2 className="text-center text-3xl font-semibold text-zinc-300 desktop:text-[40px]">
          Our Values
        </h2>
      </FadeIn>
      <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
        {value.map((value, index) => (
          <FadeIn
            delay={0.05 * index}
            key={value.value.replace(/\s+/g, "-").toLowerCase()}
          >
            <ValueCard
              className={cn(
                "",
                index === 2 && "tablet:col-span-2 desktop:col-span-1",
              )}
              {...value}
            />
          </FadeIn>
        ))}
      </div>
    </FadeIn>
  );
}
