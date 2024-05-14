"use client";

import { useState } from "react";
import Link from "next/link";
import { useMotionValueEvent, useScroll } from "framer-motion";

import { ctaConfigV2, navConfig } from "@/config/site";

import { cn } from "@/lib/utils";

import { MainNav } from "@/components/main-nav";
import { MobileNav } from "@/components/mobile-nav";
import { Button } from "@/components/ui/button";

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
        "sticky top-0 z-50 flex h-[var(--header-height)] w-full items-center justify-center bg-background shadow-1 transition-shadow",
        isScrolled && "shadow-[0_1px_4px_0_rgba(91,91,91,.1)]",
      )}
    >
      <div className="container flex items-center justify-between">
        <MainNav className="flex-1" items={navConfig.mainNav} />
        <MobileNav className="block tablet:hidden" items={navConfig.mainNav} />
        <Button className="hidden tablet:inline-flex" asChild>
          <Link target="_blank" href={ctaConfigV2.homepage.href}>
            {ctaConfigV2.homepage.label}
          </Link>
        </Button>
      </div>
    </div>
  );
}
