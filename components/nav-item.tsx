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
        "flex w-full flex-col rounded-md p-3 hover:bg-black",
        disabled && "pointer-events-none",
      )}
      onClick={onClick}
    >
      <div className="flex gap-1">
        <p
          className={cn(
            "text-sm font-medium",
            disabled ? "text-zinc-500" : "text-white",
          )}
        >
          {title}
        </p>
        {comingSoon && (
          <Badge className="rounded-[6px] border-[1px] border-zinc-600 bg-zinc-800 px-2 text-zinc-400">
            출시예정
          </Badge>
        )}
      </div>
      {description && (
        <p className="mt-1 text-sm text-zinc-500">{description}</p>
      )}
    </Link>
  );
}
