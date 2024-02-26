"use client";

import Link from "next/link";
import { type NavigationItem } from "@/types";

import { cn } from "@/lib/utils";

import { Icons } from "@/components/ui/icons";

import { MainNavItem } from "./main-nav-item";

interface MainNavProps extends React.HTMLAttributes<HTMLDivElement> {
  items: NavigationItem[];
}

export function MainNav({ items, className }: MainNavProps) {
  return (
    <div className={cn("flex items-center", className)}>
      <Link href="/">
        <Icons.logo className="w-[124px]" />
      </Link>
      <nav className="ml-12 hidden tablet:flex">
        {items.map((navItem, index) => (
          <MainNavItem key={navItem.label} navItem={navItem} />
        ))}
      </nav>
    </div>
  );
}
