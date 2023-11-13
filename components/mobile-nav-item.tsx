import Link from "next/link";
import { NavItem } from "@/types";

import { cn } from "@/lib/utils";

import NavigationItem from "@/components/nav-item";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export default function MobileNavigationItem({ title, href, items }: NavItem) {
  if (!items) {
    return MobileNavigationLink(title, href);
  }

  return (
    <Accordion className="w-full" type="single" collapsible>
      <AccordionItem className="border-b-[#323232] p-4" value="item-1">
        <AccordionTrigger className="py-0 text-base font-medium">
          {title}
        </AccordionTrigger>
        <AccordionContent className="pb-0 pt-2">
          {items.map((navSubItem, index) => (
            <NavigationItem key={index} {...navSubItem} />
          ))}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

function MobileNavigationLink(title: string, href: string) {
  return (
    <Link
      href={href}
      className="w-full items-start border-b-[1px] border-b-[#323232] p-4 text-base font-medium"
    >
      {title}
    </Link>
  );
}
