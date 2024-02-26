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
        "flex h-full flex-col gap-6 rounded-[20px] border-2 p-6 desktop:p-9",
        className,
      )}
    >
      <header className="flex flex-col items-start gap-3">
        <div className="inline-flex items-center justify-center rounded-xl border-2 bg-white p-3.5">
          <Icon className="h-6 w-6" />
        </div>
        <h2 className="text-3xl font-semibold text-card-foreground">{value}</h2>
      </header>
      <div>
        <p className="text-pretty break-keep text-sm text-card-foreground desktop:text-base">
          {description}
        </p>
      </div>
    </article>
  );
}
