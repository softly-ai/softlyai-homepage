"use client";

import Link from "next/link";

import { cn } from "@/lib/utils";

import SiteMenubarItem from "./site-menubar-item";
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

const productMenuItems = [
  {
    title: "AI.LookUP",
    description: "Done with ctrl+F. Just Ask.",
    href: "/products/ai-lookup",
    badgeName: "출시예정",
  },
  {
    title: "AI.Chat API",
    description: "회사 고유 자료를 참고하여 의도에 알맞은 답변을 생성합니다.",
    href: "/products/ai-chat",
    badgeName: null,
  },
];

// TODO: 확인 필요
const companyMenuItems = [
  {
    title: "News",
    description: "",
    href: "/company/news",
    badgeName: null,
  },
  {
    title: "Publication",
    description: "",
    href: "/company/publication",
    badgeName: null,
  },
];

export default function SiteMenubar() {
  return (
    <NavigationMenu className="hidden desktop:block">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={cn(
              navigationMenuTriggerStyle(),
              "bg-inherit text-base hover:bg-accent/10 hover:text-white data-[state=open]:bg-accent/10",
            )}
          >
            Product
          </NavigationMenuTrigger>
          {/* ISSUE: NavigationMenuViewport에 있는 border 때문에 border 존재 */}
          {/* https://github.com/shadcn-ui/ui/issues/94 */}
          <NavigationMenuContent className="outline-none ring-0">
            <ul className="w-[283px] gap-3 border-[1px] border-zinc-800 bg-zinc-900 p-4 shadow-md outline-none ring-transparent">
              {productMenuItems.map((product: MenuItemProps) => (
                <SiteMenubarItem
                  key={product.title}
                  title={product.title}
                  href={product.href}
                  badgeName={product.badgeName}
                >
                  {product.description}
                </SiteMenubarItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href={"/docs"} legacyBehavior passHref>
            <NavigationMenuLink
              className={cn(
                navigationMenuTriggerStyle(),
                "bg-inherit text-base hover:bg-accent/10 hover:text-white data-[state=open]:bg-accent/10",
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
              "bg-inherit text-base hover:bg-accent/10 hover:text-white data-[state=open]:bg-accent/10",
            )}
          >
            Company
          </NavigationMenuTrigger>
          <NavigationMenuContent className="outline-none ring-0">
            {/* ISSUE: Navigation item이 등장하는 위치가 고정됨, 이 또한 NavigationViewport에서 발생하는 이슈로 파악됨 */}
            <ul className="w-[283px] gap-3 border-[1px] border-zinc-800 bg-zinc-900 p-4 shadow-md outline-none ring-transparent">
              {companyMenuItems.map((company: MenuItemProps) => (
                <SiteMenubarItem
                  key={company.title}
                  title={company.title}
                  href={company.href}
                  badgeName={company.badgeName}
                >
                  {company.description}
                </SiteMenubarItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
