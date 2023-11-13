import Link from "next/link";
import { NavItem } from "@/types";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

import MobileNavigationItem from "./mobile-nav-item";

type MainNavProps = {
  items: NavItem[];
};

export default function MobileNav({ items }: MainNavProps) {
  return (
    <div className="fixed inset-x-0 z-50 bg-[#131315] desktop:hidden">
      <div className="container flex h-screen flex-col items-center justify-start">
        {items.map((navItem, index) => (
          <MobileNavigationItem key={index} {...navItem} />
        ))}
        <Button className="mt-6 text-base font-semibold">
          <Link href="#" className="font-semibold">
            도입 문의하기
          </Link>
        </Button>
      </div>
    </div>
  );
}
