import Link from "next/link";
import { NavItemsWithDetail } from "@/types";

import { cn } from "@/lib/utils";

import { Badge } from "@/components/ui/badge";

type NavigationItemProps = NavItemsWithDetail & { onClick?: () => void };

export default function NavigationItem({
  title,
  href,
  disabled,
  comingSoon,
  description,
  external,
  onClick,
}: NavigationItemProps) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : "_self"}
      className={cn(
        "flex w-full flex-col gap-2 rounded-md border bg-secondary p-4 [&:not(:first-child)]:mt-2",
        disabled && "pointer-events-none",
      )}
      onClick={onClick}
    >
      <div className="flex items-center gap-4">
        <p className="text-base font-medium">{title}</p>
        {comingSoon && (
          <Badge
            variant="outline"
            className="rounded-sm bg-muted text-xs text-muted-foreground"
          >
            BETA
          </Badge>
        )}
      </div>
      {description && <p className="text-balance text-xs">{description}</p>}
    </Link>
  );
}
