"use client";

import { useState } from "react";
import Link from "next/link";
import { MainNavItem } from "@/types";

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
        <nav className="flex items-center">
          {items.map((item, index) => (
            <div key={index}>{item.title}</div> //TODO: render main nav item which renders link if it doesn't have subitem, else return hoverable popover
          ))}
        </nav>
        <Button>
          <Link href="#">도입 문의하기</Link>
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
