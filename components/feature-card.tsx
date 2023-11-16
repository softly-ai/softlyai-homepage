import { cn } from "@/lib/utils";

import { Icons } from "@/components/ui/icons";

export interface Feature {
  icon: keyof typeof Icons;
  value: string;
  description: string;
}

interface FeatureCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    Feature {}

export function FeatureCard({
  icon,
  value,
  description,
  className,
}: FeatureCardProps) {
  const Icon = Icons[icon];

  return (
    <article
      className={cn(
        "bg-feature-card flex flex-col gap-6 rounded-[20px] border border-zinc-700 p-6 desktop:p-9",
        className,
      )}
    >
      <header className="flex flex-col items-start gap-3">
        <div className="inline-flex items-center justify-center rounded-full border-[1.5px] border-zinc-800 bg-black/50 p-[18px]">
          <Icon className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-semibold text-white">{value}</h2>
      </header>
      <div>
        <p className="min-h-[160px] break-keep text-sm leading-6 text-zinc-400">
          {description}
        </p>
      </div>
    </article>
  );
}
