"use client";

import { useState } from "react";
import Link from "next/link";
import { MainNavItem } from "@/types";

import NavigationItem from "@/components/navigation-item";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";

interface MainNavProps {
  items: MainNavItem[];
}

export function MainNav({ items }: MainNavProps) {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  return (
    <div className="desktop:w-full">
      <div className="hidden desktop:flex desktop:justify-between">
        <nav className="flex items-center gap-2 px-4 py-2 font-medium">
          {items.map((item: MainNavItem, index) => (
            <NavigationItem
              key={index}
              trigger={item.title}
              contents={"subItems" in item ? item.subItems : null}
            />
          ))}
        </nav>
        <Button>
          <Link href="#" className="font-semibold">
            도입 문의하기
          </Link>
        </Button>
      </div>
      <button
        className="tablet:block desktop:hidden"
        onClick={() => setShowMobileMenu(!showMobileMenu)}
      >
        {showMobileMenu ? <Icons.menu /> : <Icons.close />}
      </button>
      {/* {showMobileMenu && items && (
        <MobileNav items={items}>{children}</MobileNav>
      )} */}
    </div>
  );
}
