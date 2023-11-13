import Link from "next/link";
import { NavItem } from "@/types";

import MobileNavigationItem from "@/components/mobile-nav-item";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

type MainNavProps = {
  items: NavItem[];
};

export default function MobileNav({ items }: MainNavProps) {
  return (
    <div className="fixed inset-x-0 top-[62px] z-50 bg-[#131315] desktop:hidden">
      <div className="container flex h-screen flex-col items-center justify-start">
        <Accordion className="w-full" type="single" collapsible>
          {items.map((navItem, index) => (
            <MobileNavigationItem key={index} {...navItem} />
          ))}
        </Accordion>
        <Button className="mt-6 text-base font-semibold">
          <Link href="#" className="font-semibold">
            도입 문의하기
          </Link>
        </Button>
      </div>
    </div>
  );
}
