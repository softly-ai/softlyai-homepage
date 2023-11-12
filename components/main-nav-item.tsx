import React from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { MenuItemProps } from "@/components/main-nav";
import { Badge } from "@/components/ui/badge";

export default function MainNavigationItem({
  title,
  description,
  href,
  comingSoon,
}: MenuItemProps) {
  return (
    <Link href={href} className="flex flex-col gap-1 p-3">
      <div className="flex gap-1">
        <p className={comingSoon ? "text-zinc-500" : "text-white"}>{title}</p>
        {comingSoon && (
          <Badge className="pointer-events-none rounded-[6px] border-[1px] border-zinc-600 bg-zinc-800 px-2 text-zinc-400">
            출시예정
          </Badge>
        )}
      </div>
      <p className="text-sm text-zinc-500">{description}</p>
    </Link>
  );
}
