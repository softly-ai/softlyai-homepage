import Link from "next/link";
import { FooterItem } from "@/types";

import { Button } from "@/components/ui/button";

export default function FooterNavigationItem({
  title,
  href,
  items,
}: FooterItem) {
  if (!items) {
    return (
      <Link
        href={href}
        className="px-4 py-2 text-base font-normal text-white hover:underline hover:underline-offset-2"
      >
        {title}
      </Link>
    );
  }
  return (
    <div className="flex flex-col items-start">
      <p className="px-4 py-2 text-base font-semibold">{title}</p>
      {items.map((navItem, index) => (
        <Link
          key={index}
          href={navItem.href}
          className="px-4 py-2 text-base font-normal hover:underline hover:underline-offset-2"
        >
          {navItem.title}
        </Link>
      ))}
    </div>
  );
}
