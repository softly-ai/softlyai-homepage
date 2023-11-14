"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { NavItem } from "@/types";

import MainNavigationItem from "@/components/main-nav-item";
import MobileNav from "@/components/mobile-nav";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";

interface MainNavProps {
  items: NavItem[];
}

export function MainNav({ items }: MainNavProps) {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    const isLocked = document.body.classList.contains("locked");

    if (showMobileMenu && !isLocked) {
      document.body.classList.add("locked");
    }

    return () => document.body.classList.remove("locked");
  }, [showMobileMenu]);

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
      <Button
        variant={"ghost"}
        className="asChild hover:bg-black hover:text-white tablet:block desktop:hidden"
        onClick={() => setShowMobileMenu(!showMobileMenu)}
      >
        {showMobileMenu ? <Icons.close /> : <Icons.menu />}
      </Button>
      {showMobileMenu && <MobileNav items={items} />}
    </div>
  );
}
