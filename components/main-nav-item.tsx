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
      <Link
        className="inline-flex h-auto w-full rounded p-2 text-[13px] font-normal hover:bg-accent hover:text-accent-foreground"
        target="_blank"
        href={navItem.href}
      >
        {navItem.label}
      </Link>
    );
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger className="inline-flex items-center p-2">
        <p className="text-[13px] ">{navItem.label}</p>
        <Icons.chevronDown
          className={cn(
            "ml-1.5 h-3.5 w-3.5 text-muted-foreground transition-all",
            isOpen && "rotate-180",
          )}
        />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className={cn(
          "flex flex-col p-2 shadow-md",
          navItem.links && "w-[218px]",
          navItem.products && "w-[303px]",
        )}
      >
        {navItem.links &&
          navItem.links.map((link) => (
            <Link
              className="inline-flex rounded p-3 text-[13px] transition-colors hover:bg-accent hover:text-accent-foreground"
              target={link.external ? "_blank" : "_self"}
              onClick={handleTogglePopover}
              key={link.label}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        {navItem.products &&
          navItem.products.map((product) => (
            <Link
              className="inline-flex rounded transition-colors hover:bg-accent hover:text-accent-foreground"
              target={product.external ? "_blank" : "_self"}
              onClick={handleTogglePopover}
              key={product.title}
              href={product.href}
            >
              <div className="space-y-1 p-3">
                <header className="flex items-center justify-start gap-2">
                  <h2 className="text-[13px] font-medium leading-[14px] text-card-foreground">
                    {product.title}
                  </h2>
                </header>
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
