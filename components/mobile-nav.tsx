"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavigationItem, ProductLink } from "@/types";

import { cn } from "@/lib/utils";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

import { Badge } from "./ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

interface MobileNavProps {
  items: NavigationItem[];
}

export function MobileNav({ items }: MobileNavProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const handleHamburgerClick = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    setIsOpen(() => false);
  }, [pathname]);

  return (
    <>
      <button
        onClick={handleHamburgerClick}
        aria-label={isOpen ? "Open menu" : "Close menu"}
        className="flex h-8 w-8 select-none items-center justify-center rounded-full border bg-transparent transition-colors focus:outline-none"
      >
        <div
          className={cn(
            "absolute h-[1.5px] w-3.5 -translate-y-1 bg-gray-500 transition-transform",
            isOpen && "translate-y-0 rotate-45 scale-x-110",
          )}
        ></div>
        <div
          className={cn(
            "absolute h-[1.5px] w-3.5 translate-y-1 bg-gray-500 transition-transform",
            isOpen && "translate-y-0 -rotate-45 scale-x-110",
          )}
        ></div>
      </button>
      {isOpen && (
        <nav className="container absolute left-0 top-16  min-h-[calc(100dvh_-_64px)] w-full space-y-2 bg-gradient-to-b from-white to-[#fafafa] py-4">
          <Button size="lg" asChild className="w-full font-bold">
            <Link href="#">Request a demo</Link>
          </Button>
          <ul className="mobile-nav">
            <Accordion className="w-full" type="single" collapsible>
              {items.map((navItem, index) => (
                <MobileNavItem key={navItem.label} {...navItem} />
              ))}
            </Accordion>
          </ul>
        </nav>
      )}
    </>
  );
}

function MobileNavItem(navItem: NavigationItem) {
  if (navItem.external && navItem.href) {
    return (
      <AccordionItem
        className="border-none py-4 text-base hover:no-underline"
        value={navItem.label}
        asChild
      >
        <Link
          className="inline-flex w-full text-base font-medium hover:underline active:underline"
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
      <AccordionTrigger className="hover:no-underline">
        {navItem.label}
      </AccordionTrigger>
      {navItem.products &&
        navItem.products.map((product) => (
          <MobileProductNavItem key={product.title} product={product} />
        ))}
      {navItem.links &&
        navItem.links.map((link) => (
          <AccordionContent asChild key={link.label}>
            <Link target={link.external ? "_blank" : "_self"} href={link.href}>
              {link.label}
            </Link>
          </AccordionContent>
        ))}
    </AccordionItem>
  );
}

function MobileProductNavItem({ product }: { product: ProductLink }) {
  return (
    <AccordionContent asChild className="pb-0">
      <Link target={product.external ? "_blank" : "_self"} href={product.href}>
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
          <p className="text-sm text-muted-foreground">{product.description}</p>
        </div>
      </Link>
    </AccordionContent>
  );
}
