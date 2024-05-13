import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Section({ className, children }: SectionProps) {
  return (
    <section className={cn("py-8 desktop:py-12", className)}>
      {children}
    </section>
  );
}
