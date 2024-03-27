"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavigationItem, ProductLink } from "@/types";

import { ctaConfigV2 } from "@/config/site";

import { cn } from "@/lib/utils";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";

interface MobileNavProps extends React.HTMLAttributes<HTMLDivElement> {
  items: NavigationItem[];
}

export function MobileNav({ items, className }: MobileNavProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const handleHamburgerClick = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    setIsOpen(() => false);
  }, [pathname]);

  return (
    <div className={cn(className)}>
      <button
        onClick={handleHamburgerClick}
        aria-label={isOpen ? "Open menu" : "Close menu"}
        className="flex h-6 w-6 select-none items-center justify-center bg-transparent transition-colors focus:outline-none"
      >
        <div
          className={cn(
            "absolute h-[1.5px] w-3.5 -translate-y-[4.5px] rounded-full bg-foreground transition-transform",
            isOpen && "translate-y-0 rotate-45 scale-x-110",
          )}
        ></div>
        <div
          className={cn(
            "absolute h-[1.5px] w-3.5 -translate-y-0 rounded-full bg-foreground transition-transform",
            isOpen && "h-0 opacity-0",
          )}
        ></div>
        <div
          className={cn(
            "absolute h-[1.5px] w-3.5 translate-y-[4.5px] rounded-full bg-foreground transition-transform",
            isOpen && "translate-y-0 -rotate-45 scale-x-110",
          )}
        ></div>
      </button>
      {isOpen && (
        <nav className="container absolute left-0 top-16 min-h-[calc(100dvh_-_64px)] w-full bg-white py-4">
          <ul className="felx flex-col">
            <Accordion className="w-full" type="single" collapsible>
              {items.map((navItem, index) => (
                <MobileNavItem key={navItem.label} {...navItem} />
              ))}
            </Accordion>
          </ul>
          <div className="mt-6 text-center">
            <Button asChild className="font-semibold">
              <Link target="_blank" href={ctaConfigV2.homepage.href}>
                Request a demo
              </Link>
            </Button>
          </div>
        </nav>
      )}
    </div>
  );
}

function MobileNavItem(navItem: NavigationItem) {
  if (navItem.external && navItem.href) {
    return (
      <AccordionItem
        className="border-none py-4 text-sm hover:no-underline"
        value={navItem.label}
        asChild
      >
        <Link
          className="inline-flex w-full text-sm font-medium hover:underline active:underline"
          target="_blank"
          href={navItem.href}
        >
          {navItem.label}
        </Link>
      </AccordionItem>
    );
  }

  return (
    <AccordionItem value={navItem.label}>
      <AccordionTrigger
        className="gap-1.5 text-sm hover:no-underline"
        icon={
          <Icons.chevronDown className="h-3.5 w-3.5 shrink-0 stroke-[1.5px] text-foreground transition-transform duration-200" />
        }
      >
        {navItem.label}
      </AccordionTrigger>
      {navItem.products &&
        navItem.products.map((product) => (
          <MobileProductNavItem key={product.title} product={product} />
        ))}
      {navItem.links &&
        navItem.links.map((link) => (
          <AccordionContent noPaddingBottom asChild key={link.label}>
            <Link
              className="flex p-3 text-sm font-medium"
              target={link.external ? "_blank" : "_self"}
              href={link.href}
            >
              {link.label}
            </Link>
          </AccordionContent>
        ))}
    </AccordionItem>
  );
}

function MobileProductNavItem({ product }: { product: ProductLink }) {
  return (
    <AccordionContent noPaddingBottom asChild>
      <Link
        className="flex flex-col p-3"
        target={product.external ? "_blank" : "_self"}
        href={product.href}
      >
        <h2 className="text-sm font-medium">{product.title}</h2>
        <p className="font-kr text-2xs text-secondary-foreground">
          {product.description}
        </p>
      </Link>
    </AccordionContent>
  );
}
