"use client";

import Link from "next/link";
import { type NavigationItem } from "@/types";

import { cn } from "@/lib/utils";

import { MainNavItem } from "@/components/main-nav-item";
import { Icons } from "@/components/ui/icons";

interface MainNavProps extends React.HTMLAttributes<HTMLDivElement> {
  items: NavigationItem[];
}

export function MainNav({ items, className }: MainNavProps) {
  return (
    <div className={cn("flex items-center", className)}>
      <Link href="/">
        <Icons.logo className="h-[38.48px] w-[104px]" />
      </Link>
      <nav className="ml-5 hidden tablet:flex tablet:items-center">
        {items.map((navItem) => (
          <MainNavItem key={navItem.label} navItem={navItem} />
        ))}
      </nav>
    </div>
  );
}
