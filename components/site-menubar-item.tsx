import React from "react";

import { cn } from "@/lib/utils";

import { Badge } from "./ui/badge";
import { NavigationMenuLink } from "./ui/navigation-menu";

function SiteMenubarItem(
  {
    className,
    title,
    href,
    badgeName,
    children,
    ...props
  }: {
    className?: string;
    title: string;
    href: string;
    badgeName: string | null;
    children: React.ReactNode;
  },
  ref: React.Ref<HTMLAnchorElement>,
) {
  console.log("SiteNavigationMenuItem");
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "flex select-none flex-col gap-1 rounded-[6px] p-3 outline-none hover:bg-black",
            className,
          )}
          href={href}
          {...props}
        >
          <div className="flex items-center gap-1 text-sm font-medium leading-none text-white">
            <p className={cn(badgeName ? "text-zinc-500" : "", className)}>
              {title}
            </p>
            {badgeName ? (
              <Badge className="pointer-events-none rounded-[6px] border-[1px] border-zinc-600 bg-zinc-800 px-2 text-zinc-400">
                {badgeName}
              </Badge>
            ) : null}
          </div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
}

export default React.forwardRef(SiteMenubarItem);
SiteMenubarItem.displayName = "SiteNavigationMenuItem";
