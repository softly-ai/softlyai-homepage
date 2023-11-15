import Link from "next/link";
import { NavItem } from "@/types";

import NavigationItem from "@/components/nav-item";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type MobileNavigationItemProps = NavItem & {
  onClick: () => void;
};

export default function MobileNavigationItem({
  title,
  href,
  items,
  onClick,
}: MobileNavigationItemProps) {
  if (!items) {
    return NavigationLink({ onClick, title, href });
  }

  return (
    <AccordionItem
      className="border-b-[#323232] px-0 pt-4 data-[state=closed]:pb-4"
      value={title}
    >
      <AccordionTrigger className="px-4 py-2 text-base font-medium hover:no-underline data-[state=open]:mb-3">
        {title}
      </AccordionTrigger>
      <AccordionContent className="px-2">
        {items.map((navSubItem, index) => (
          <NavigationItem onClick={onClick} key={index} {...navSubItem} />
        ))}
      </AccordionContent>
    </AccordionItem>
  );
}

type NavigationLinkProps = {
  title: string;
  href: string;
  onClick: () => void;
};
function NavigationLink({ title, href, onClick }: NavigationLinkProps) {
  return (
    <AccordionItem className="border-b-[#323232] py-4" value={title}>
      <Link
        target="_blank"
        onClick={onClick}
        href={href}
        className="inline-flex w-full px-4 py-2 text-base font-medium hover:underline active:underline"
      >
        {title}
      </Link>
    </AccordionItem>
  );
}
