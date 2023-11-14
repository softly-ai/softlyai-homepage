import { cn } from "@/lib/utils";

import { FadeIn } from "@/components/animated/fade-in";

import gradients from "./gradients.module.css";

interface GradientSectionBorderProps {}

export function GradientSectionBorder({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className={cn("relative overflow-hidden")}>
      <FadeIn noVertical viewTriggerOffset>
        <span
          className={cn(
            "white absolute top-0 h-[1px] w-full opacity-25",
            gradients.gradientSectionBorderDivider,
          )}
        />
        <span
          className={cn(
            gradients.gradientSectionBorder,
            gradients.gradientSectionBorderLeft,
            "dark:opacity-35 opacity-[0.15]",
          )}
        />
        <span
          className={cn(
            gradients.gradientSectionBorder,
            gradients.gradientSectionBorderRight,
            "dark:opacity-35 opacity-[0.15]",
          )}
        />
      </FadeIn>
      {children}
    </section>
  );
}
