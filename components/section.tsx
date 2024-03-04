import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Section({ className, children }: SectionProps) {
  return (
    <section className={cn("py-14 tablet:py-[88px]", className)}>
      {children}
    </section>
  );
}
