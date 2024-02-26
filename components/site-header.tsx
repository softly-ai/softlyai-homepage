"use client";

import { useState } from "react";
import Link from "next/link";
import { useMotionValueEvent, useScroll } from "framer-motion";

import { ctaConfigV2, navConfigV2 } from "@/config/site";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";

import { MainNav } from "./main-nav";
import { MobileNav } from "./mobile-nav";

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 20 && !isScrolled) {
      setIsScrolled(true);
    } else if (latest <= 20 && isScrolled) {
      setIsScrolled(false);
    }
  });

  return (
    <div
      className={cn(
        "sticky top-0 z-50 flex min-h-16 w-full items-center justify-center shadow-none transition-shadow",
        isScrolled && "shadow-[0_1px_0_0_rgba(0,0,0,.1)]",
      )}
    >
      <div className="container flex items-center justify-between">
        <MainNav className="flex-1" items={navConfigV2.mainNav} />
        <MobileNav
          className="block tablet:hidden"
          items={navConfigV2.mainNav}
        />
        <Button
          className="hidden rounded-full px-5 py-2.5 font-semibold tablet:block"
          asChild
        >
          <Link target="_blank" href={ctaConfigV2.homepage.href}>
            {ctaConfigV2.homepage.label}
          </Link>
        </Button>
      </div>
    </div>
  );
}
