"use client";

import Link from "next/link";
import { NavItem } from "@/types";

import MainNavigationItem from "@/components/main-nav-item";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";

interface MainNavProps {
  items: NavItem[];
  showMobileMenu: boolean;
  setShowMobileMenu: (showMobileMenu: boolean) => void;
}

export function MainNav({
  items,
  showMobileMenu,
  setShowMobileMenu,
}: MainNavProps) {
  return (
    <div className="desktop:w-full">
      <div className="hidden items-center desktop:flex desktop:justify-between">
        <nav className="flex items-center gap-2 font-medium">
          {items.map((navItem, index) => (
            <MainNavigationItem key={index} {...navItem} />
          ))}
        </nav>
        <Button>
          <Link href="#" className="text-base font-semibold">
            도입 문의하기
          </Link>
        </Button>
      </div>
      <button
        className="tablet:block desktop:hidden"
        onClick={() => setShowMobileMenu(!showMobileMenu)}
      >
        {showMobileMenu ? <Icons.close /> : <Icons.menu />}
      </button>
    </div>
  );
}
