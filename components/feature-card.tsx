import { cn } from "@/lib/utils";

import { Icons } from "@/components/ui/icons";

export interface Feature {
  icon: keyof typeof Icons;
  value: string;
  descriptions: string[];
}

interface FeatureCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    Feature {}

export function FeatureCard({
  icon,
  value,
  descriptions,
  className,
}: FeatureCardProps) {
  const Icon = Icons[icon];

  return (
    <article
      className={cn(
        "bg-feature-card flex items-start rounded-[20px] border border-zinc-700 p-6 desktop:p-9",
        "flex flex-col space-x-0 space-y-8 md:flex-row md:space-x-8 md:space-y-0",
        className,
      )}
    >
      <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#51504f] to-[#242424]/[0.1]">
        <div className=" relative flex  h-12 w-12 items-center justify-center overflow-hidden  rounded-[10px] bg-[#2525251f] shadow-inner ">
          <Icon className="h-6 w-6" />
        </div>
      </div>
      <div>
        <h2 className="mb-4 text-2xl font-semibold text-white">{value}</h2>
        <div>
          <p className="break-keep text-base leading-6 text-white/60 tablet:min-h-[100px] ">
            {description}
          </p>
        </div>
      </div>
    </article>
  );
}
