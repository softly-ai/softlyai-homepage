"use client";

import { useState } from "react";
import Link from "next/link";

import { siteConfig } from "@/config/site";

import { cn } from "@/lib/utils";

import { MainNav } from "@/components/main-nav";
import MobileNav from "@/components/mobile-nav";
import { Icons } from "@/components/ui/icons";

export default function SiteHeader() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  return (
    <div className={cn("fixed top-0 z-50 w-full bg-black")}>
      <div
        className={cn(
          "container flex items-center justify-between px-6 py-4 desktop:gap-10",
        )}
      >
        <Link href="/">
          <Icons.logo className="h-[26px] w-[127px]" viewBox="0 0 127 26" />
        </Link>
        <MainNav
          items={siteConfig.mainNav}
          showMobileMenu={showMobileMenu}
          setShowMobileMenu={setShowMobileMenu}
        />
      </div>
      {showMobileMenu && <MobileNav items={siteConfig.mainNav} />}
    </div>
  );
}
