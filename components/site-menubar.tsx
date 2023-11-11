"use client";

import Link from "next/link";

import { cn } from "@/lib/utils";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "./ui/navigation-menu";

type MenuItemProps = {
  title: string;
  description: string;
  href: string;
  badgeName: string | null;
};

export default function SiteMenubar() {
  return (
    <NavigationMenu className="hidden desktop:block">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={cn(
              navigationMenuTriggerStyle(),
              "bg-inherit hover:bg-accent/20 hover:text-white data-[state=open]:bg-accent/20",
            )}
          >
            Product
          </NavigationMenuTrigger>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href={"/docs"} legacyBehavior passHref>
            <NavigationMenuLink
              className={cn(
                navigationMenuTriggerStyle(),
                "bg-inherit hover:bg-accent/20 hover:text-white data-[state=open]:bg-accent/20",
              )}
            >
              Careers
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={cn(
              navigationMenuTriggerStyle(),
              "bg-inherit hover:bg-accent/20 hover:text-white data-[state=open]:bg-accent/20",
            )}
          >
            Company
          </NavigationMenuTrigger>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
