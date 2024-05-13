"use client";

import { useState } from "react";
import Link from "next/link";
import { NavigationItem } from "@/types";

import { cn } from "@/lib/utils";

import { Icons } from "@/components/ui/icons";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuItemContent,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface MainNavItemProps {
  navItem: NavigationItem;
}

export function MainNavItem({ navItem }: MainNavItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleTogglePopover = () => setIsOpen((prev) => !prev);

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
      <DropdownMenuTrigger showIcon>{navItem.label}</DropdownMenuTrigger>
      {navItem.links && (
        <DropdownMenuContent>
          {navItem.links.map((link) => (
            <DropdownMenuItem key={link.label} asChild>
              <Link href={link.href}>
                <DropdownMenuItemContent title={link.label} />
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      )}
      {navItem.products && (
        <DropdownMenuContent withDescription>
          {navItem.products.map((product) => (
            <DropdownMenuItem key={product.title} asChild>
              <Link href={product.href}>
                <DropdownMenuItemContent
                  title={product.title}
                  description={product.description}
                />
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      )}
    </DropdownMenu>
  );

  // return (
  //   <Popover open={isOpen} onOpenChange={setIsOpen}>
  //     <PopoverTrigger
  //       className={cn(
  //         "inline-flex h-9 items-center gap-1.5 px-4 text-sm font-medium text-foreground transition-all hover:opacity-60",
  //         isOpen && "opacity-60",
  //       )}
  //     >
  //       <p>{navItem.label}</p>
  //       <Icons.chevronDown
  //         className={cn(
  //           "h-3.5 w-3.5 text-foreground transition-all",
  //           isOpen && "rotate-180",
  //         )}
  //       />
  //     </PopoverTrigger>
  //     <PopoverContent
  //       align="start"
  //       className={cn(
  //         "flex flex-col rounded-xl border-[0.5px] p-2 shadow-[0_4px_6px_0_rgba(0,0,0,0.09)]",
  //         navItem.links && "w-[160px]",
  //         navItem.products && "w-[280px]",
  //       )}
  //     >
  //       {navItem.links &&
  //         navItem.links.map((link) => (
  //           <Link
  //             key={link.label}
  //             target={link.external ? "_blank" : "_self"}
  //             className="inline-flex p-2 text-sm font-medium transition-opacity hover:opacity-60"
  //             onClick={handleTogglePopover}
  //             href={link.href}
  //           >
  //             {link.label}
  //           </Link>
  //         ))}
  //       {navItem.products &&
  //         navItem.products.map((product) => (
  //           <Link
  //             className="inline-flex flex-col p-2 transition-opacity hover:opacity-60"
  //             target={product.external ? "_blank" : "_self"}
  //             onClick={handleTogglePopover}
  //             key={product.title}
  //             href={product.href}
  //           >
  //             <h2 className="text-sm font-medium">{product.title}</h2>
  //             <p className="font-kr text-2xs text-secondary-foreground">
  //               {product.description}
  //             </p>
  //           </Link>
  //         ))}
  //     </PopoverContent>
  //   </Popover>
  // );
}
