import React, { useState } from "react";
import Link from "next/link";
import { NavItem } from "@/types";

import { cn } from "@/lib/utils";

import NavigationItem from "@/components/nav-item";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function MainNavigationItem({ title, href, items }: NavItem) {
  const [isOpen, setIsOpen] = useState(false);

  const handleTogglePopover = () => setIsOpen((prev) => !prev);

  if (!items) {
    return NavigationLink({ title, href });
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <Button
        className="hover:bg-zinc-800 hover:text-white"
        variant={"ghost"}
        asChild
      >
        <PopoverTrigger className="px-4 py-2">
          <p className="text-base font-medium">{title}</p>
          <Icons.chevronDown className="ml-2 h-4 w-4" />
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
          <NavigationItem
            onClick={handleTogglePopover}
            key={index}
            {...navSubItem}
          />
        ))}
      </PopoverContent>
    </Popover>
  );
}

function NavigationLink({ title, href }: { title: string; href: string }) {
  return (
    <Button
      className="w-full hover:bg-zinc-800 hover:text-white"
      variant="ghost"
      asChild
    >
      <Link href={href} className="px-4" target="_blank">
        <p className="text-base font-medium">{title}</p>
      </Link>
    </Button>
  );
}
