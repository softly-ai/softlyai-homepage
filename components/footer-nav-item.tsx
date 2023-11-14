import Link from "next/link";
import { NavItem } from "@/types";

import { cn } from "@/lib/utils";

export default function FooterNavigationItem({ title, href, items }: NavItem) {
  if (!items) {
    return (
      <Link
        href={href}
        className="self-start px-4 py-2 text-base font-normal text-white hover:underline hover:underline-offset-2"
      >
        {title}
      </Link>
    );
  }
  return (
    <div className="flex flex-col items-start">
      <p className="px-4 py-2 text-base font-semibold uppercase">{title}</p>
      {items.map((navItem, index) => (
        <Link
          key={index}
          href={navItem.href}
          className={cn(
            "px-4 py-2 text-base font-normal hover:underline hover:underline-offset-2",
            navItem.disabled && "pointer-events-none",
          )}
        >
          {navItem.title}
        </Link>
      ))}
    </div>
  );
}
