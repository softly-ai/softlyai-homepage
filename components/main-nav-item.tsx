"use client";

import { useState } from "react";
import Link from "next/link";
import { NavigationItem } from "@/types";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface MainNavItemProps {
  navItem: NavigationItem;
}

export function MainNavItem({ navItem }: MainNavItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleTogglePopover = () => setIsOpen((prev) => !prev);

  if (navItem.external && navItem.href) {
    return (
      <Button variant="ghost" size="sm" asChild>
        <Link target="_blank" href={navItem.href}>
          {navItem.label}
        </Link>
      </Button>
    );
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <Button size="sm" variant="ghost" asChild>
        <PopoverTrigger>
          <p className="text-[13px] ">{navItem.label}</p>
          <Icons.chevronDown
            className={cn(
              "h-3.5 w-3.5 text-muted-foreground transition-all",
              isOpen && "rotate-180",
            )}
          />
        </PopoverTrigger>
      </Button>
      <PopoverContent
        align="start"
        className={cn(
          "flex flex-col rounded-xl p-2 shadow-[0_4px_6px_0_rgba(0,0,0,0.09)]",
          navItem.links && "w-[160px]",
          navItem.products && "w-[280px]",
        )}
      >
        {navItem.links &&
          navItem.links.map((link) => (
            <Button
              key={link.label}
              size="sm"
              variant="ghost"
              asChild
              className="justify-start"
            >
              <Link
                target={link.external ? "_blank" : "_self"}
                onClick={handleTogglePopover}
                href={link.href}
              >
                {link.label}
              </Link>
            </Button>
          ))}
        {navItem.products &&
          navItem.products.map((product) => (
            <Link
              className="inline-flex h-16 items-center rounded-lg transition-colors hover:bg-muted"
              target={product.external ? "_blank" : "_self"}
              onClick={handleTogglePopover}
              key={product.title}
              href={product.href}
            >
              <div className="space-y-1.5 px-4">
                <h2 className="text-[13px] font-medium leading-[18px]">
                  {product.title}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {product.description}
                </p>
              </div>
            </Link>
          ))}
      </PopoverContent>
    </Popover>
  );
}
