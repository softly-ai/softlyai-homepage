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
            "absolute h-[1.4px] w-3.5 -translate-y-[4.5px] rounded-full bg-foreground transition-transform",
            isOpen && "translate-y-0 rotate-45 scale-x-110",
          )}
        />
        <div
          className={cn(
            "absolute h-[1.4px] w-3.5 -translate-y-0 rounded-full bg-foreground transition-transform",
            isOpen && "h-0 opacity-0",
          )}
        />
        <div
          className={cn(
            "absolute h-[1.4px] w-3.5 translate-y-[4.5px] rounded-full bg-foreground transition-transform",
            isOpen && "translate-y-0 -rotate-45 scale-x-110",
          )}
        />
      </button>
      {isOpen && (
        <nav className="container absolute left-0 top-16 min-h-[calc(100dvh_-_64px)] w-full bg-background py-4">
          <ul className="felx flex-col">
            <Accordion className="w-full" type="single" collapsible>
              {items.map((navItem, index) => (
                <MobileNavItem key={navItem.label} {...navItem} />
              ))}
            </Accordion>
          </ul>
          <div className="mt-5 text-center">
            <Button asChild>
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
        className="border-none py-4 hover:no-underline"
        value={navItem.label}
        asChild
      >
        <Link
          className="inline-flex w-full text-3 font-semibold hover:underline active:underline"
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
      <AccordionTrigger className="text-3 hover:no-underline">
        {navItem.label}
      </AccordionTrigger>
      {navItem.products && (
        <AccordionContent asChild>
          {navItem.products.map((product) => (
            <MobileProductNavItem key={product.title} product={product} />
          ))}
        </AccordionContent>
      )}
      {navItem.links && (
        <AccordionContent asChild>
          {navItem.links.map((link) => (
            <Link
              key={link.label}
              className="flex rounded-3 px-3 py-2 text-2 font-medium hover:bg-muted hover:text-muted-foreground"
              target={link.external ? "_blank" : "_self"}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </AccordionContent>
      )}
    </AccordionItem>
  );
}

function MobileProductNavItem({ product }: { product: ProductLink }) {
  return (
    <Link
      className="flex flex-col rounded-3 px-3 py-2 hover:bg-muted"
      target={product.external ? "_blank" : "_self"}
      href={product.href}
    >
      <h2 className="text-2 font-medium text-muted-foreground">
        {product.title}
      </h2>
      <p className="text-1 font-light text-muted-foreground">
        {product.description}
      </p>
    </Link>
  );
}
