import { cn } from "@/lib/utils";

import { Icons } from "@/components/ui/icons";

export interface Value {
  icon: keyof typeof Icons;
  value: string;
  description: string;
}

interface ValueCardProps extends React.HTMLAttributes<HTMLDivElement>, Value {}

export function ValueCard({
  icon,
  value,
  description,
  className,
}: ValueCardProps) {
  const Icon = Icons[icon];

  return (
    <article
      className={cn(
        "flex h-full flex-col gap-6 rounded-[20px] border border-zinc-700 p-6 desktop:p-9",
        className,
      )}
    >
      <header className="flex flex-col items-start gap-3">
        <div className="inline-flex items-center justify-center rounded-full bg-black/50 p-[18px]">
          <Icon className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-semibold text-white">{value}</h2>
      </header>
      <div>
        <p className="break-keep text-sm text-zinc-100 desktop:text-base">
          {description}
        </p>
      </div>
    </article>
  );
}
