"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { NavItem } from "@/types";

import { ctaConfig } from "@/config/site";

import MainNavigationItem from "@/components/main-nav-item";
import MobileNav from "@/components/mobile-nav";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";

interface MainNavProps {
  items: NavItem[];
}

export function MainNav({ items }: MainNavProps) {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const toggleMobileMenu = () => setShowMobileMenu((prev) => !prev);

  useEffect(() => {
    const isLocked = document.body.classList.contains("locked");

    if (showMobileMenu && !isLocked) {
      document.body.classList.add("locked");
    }

    return () => document.body.classList.remove("locked");
  }, [showMobileMenu]);

  return (
    <div className="relative desktop:w-full">
      <div className="hidden desktop:flex desktop:justify-between">
        <nav className="flex items-center font-medium">
          {items.map((navItem, index) => (
            <MainNavigationItem key={index} {...navItem} />
          ))}
        </nav>
        <Button>
          <Link
            href={ctaConfig.homepage.url}
            target="_blank"
            className="text-base font-semibold"
          >
            Start free trial
          </Link>
        </Button>
      </div>
      <button
        className="items-center p-2 tablet:block desktop:hidden"
        onClick={() => setShowMobileMenu(!showMobileMenu)}
      >
        {showMobileMenu ? (
          <Icons.close className="h-6 w-6" />
        ) : (
          <Icons.menu className="h-6 w-6" />
        )}
      </button>
      {showMobileMenu && <MobileNav onClick={toggleMobileMenu} items={items} />}
    </div>
  );
}
