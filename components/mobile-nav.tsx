import { NavItem } from "@/types";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import MobileNavigationItem from "./mobile-nav-item";

type MainNavProps = {
  items: NavItem[];
};

export default function MobileNav({ items }: MainNavProps) {
  return (
    <div className="fixed inset-x-0 z-50 bg-[#131315]">
      <div className="container flex h-screen flex-col items-center justify-start">
        {items.map((navItem, index) => (
          <MobileNavigationItem key={index} {...navItem} />
        ))}
      </div>
    </div>
  );
}
