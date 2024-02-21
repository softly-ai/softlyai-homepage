import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLDivElement> {
  spotlight?: boolean;
}

export function Section(props: SectionProps) {
  return (
    <section className="mb-32 last:mb-0">
      <div
        className={cn(
          "pt-24",
          props.spotlight &&
            "border-t border-t-[#333] bg-gradient-to-b from-[#111] to-black",
        )}
      ></div>
      <div className={cn("container", props.className)}>{props.children}</div>
    </section>
  );
}
