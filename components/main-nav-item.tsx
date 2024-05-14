"use client";

import Link from "next/link";
import { NavigationItem } from "@/types";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Icons } from "./ui/icons";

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
              <Link href={link.href}>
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
              <Link href={product.href}>
                <p className="text-2 font-medium">{product.title}</p>
                <p className="text-1 font-light">{product.description}</p>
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
