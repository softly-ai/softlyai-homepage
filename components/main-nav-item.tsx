"use client";

import Link from "next/link";
import { NavigationItem } from "@/types";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Icons } from "@/components/ui/icons";

interface MainNavItemProps {
  navItem: NavigationItem;
}

export function MainNavItem({ navItem }: MainNavItemProps) {
  if (navItem.external && navItem.href) {
    return (
      <Link
        className="inline-flex h-8 cursor-default select-none items-center rounded-3 px-3 text-2 font-medium hover:bg-muted hover:text-muted-foreground focus:outline-none focus-visible:!ring-1 focus-visible:!ring-primary active:bg-muted active:text-foreground disabled:pointer-events-none disabled:opacity-50"
        target="_blank"
        href={navItem.href}
      >
        {navItem.label}
      </Link>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="pr-2">
        {navItem.label}
        <Icons.chevronDown className="size-4 stroke-[1.2px] text-foreground transition-transform duration-200" />
      </DropdownMenuTrigger>
      {navItem.links && (
        <DropdownMenuContent>
          {navItem.links.map((link) => (
            <DropdownMenuItem key={link.label} asChild>
              <Link
                target={link.external ? "_blank" : "_self"}
                href={link.href}
              >
                <p className="text-2 font-medium">{link.label}</p>
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      )}
      {navItem.products && (
        <DropdownMenuContent className="w-[280px]">
          {navItem.products.map((product) => (
            <DropdownMenuItem key={product.title} asChild>
              <Link
                target={product.external ? "_blank" : "_self"}
                href={product.href}
              >
                <p className="text-2 font-medium">{product.title}</p>
                <p className="text-1 font-light">{product.description}</p>
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      )}
    </DropdownMenu>
  );
}
