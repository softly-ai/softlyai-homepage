import React from "react";
import Link from "next/link";
import { NavItem } from "@/types";

import { cn } from "@/lib/utils";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function NavigationItem({ title, href, items }: NavItem) {
  if (!items) {
    return NavigationLink(title, href);
  }

  return (
    <Popover>
      <Button variant={"ghost"} asChild>
        <PopoverTrigger className="px-4 py-2 text-base font-medium">
          {title} <Icons.chevronDown className="ml-2 h-4 w-4" />
        </PopoverTrigger>
      </Button>
      <PopoverContent
        align="start"
        className={cn(
          "flex flex-col border-[1px] border-zinc-800 bg-zinc-900 p-4 shadow-md",
          title === "Product" ? "w-[283px]" : "w-[140px]",
        )}
      >
        {items.map((navSubItem, index) => (
          <Link
            key={index}
            href={navSubItem.href}
            className={cn(
              "flex flex-col rounded-md p-3 hover:bg-black",
              navSubItem.disabled && "pointer-events-none",
            )}
          >
            <div className="flex gap-1">
              <p
                className={cn(
                  "text-sm font-medium",
                  navSubItem.disabled ? "text-zinc-500" : "text-white",
                )}
              >
                {navSubItem.title}
              </p>
              {navSubItem.comingSoon && (
                <Badge className="rounded-[6px] border-[1px] border-zinc-600 bg-zinc-800 px-2 text-zinc-400">
                  출시예정
                </Badge>
              )}
            </div>
            {navSubItem.description && (
              <p className="mt-1 text-sm text-zinc-500">
                {navSubItem.description}
              </p>
            )}
          </Link>
        ))}
      </PopoverContent>
    </Popover>
  );
}

function NavigationLink(title: string, href: string) {
  return (
    <Button variant={"ghost"} asChild>
      <Link href={href} className="px-4 text-base font-medium">
        {title}
      </Link>
    </Button>
  );
}
