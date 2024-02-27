"use client";

import { useState } from "react";
import Link from "next/link";
import { NavigationItem } from "@/types";

import { cn } from "@/lib/utils";

import { Badge } from "@/components/ui/badge";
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
        className="inline-flex w-full rounded px-4 py-2 text-[15px] font-medium hover:bg-accent hover:text-accent-foreground"
        target="_blank"
        href={navItem.href}
      >
        {navItem.label}
      </Link>
    );
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <Button variant="ghost" asChild>
        <PopoverTrigger className="px-4 py-2">
          <p className="text-[15px] font-medium">{navItem.label}</p>
          <Icons.chevronDown className="ml-1.5 h-4 w-4 text-muted-foreground" />
        </PopoverTrigger>
      </Button>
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
              className="inline-flex rounded p-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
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
                <header className="flex justify-start gap-2">
                  <h2 className="font-medium text-card-foreground">
                    {product.title}
                  </h2>
                  {product.version !== "production" && (
                    <Badge
                      variant="outline"
                      className="rounded bg-muted px-2 font-mono text-xs font-black uppercase text-muted-foreground"
                    >
                      {product.version}
                    </Badge>
                  )}
                </header>
                <p className="text-sm text-muted-foreground">
                  {product.description}
                </p>
              </div>
            </Link>
          ))}
      </PopoverContent>
    </Popover>
  );
}
