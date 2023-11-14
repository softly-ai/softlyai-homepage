import Link from "next/link";
import { NavItem } from "@/types";

import NavigationItem from "@/components/nav-item";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function MobileNavigationItem({ title, href, items }: NavItem) {
  if (!items) {
    return NavigationLink({ title, href });
  }

  return (
    <AccordionItem className="border-b-[#323232] p-4" value={title}>
      <AccordionTrigger className="py-0 text-base font-medium hover:no-underline">
        {title}
      </AccordionTrigger>
      <AccordionContent className="pb-0 pt-2">
        {items.map((navSubItem, index) => (
          <NavigationItem key={index} {...navSubItem} />
        ))}
      </AccordionContent>
    </AccordionItem>
  );
}

function NavigationLink({ title, href }: { title: string; href: string }) {
  return (
    <AccordionItem className="border-b-[#323232] p-4" value={title}>
      <Link
        href={href}
        className="inline-flex w-full text-base font-medium hover:underline active:underline"
      >
        {title}
      </Link>
    </AccordionItem>
  );
}
