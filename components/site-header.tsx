"use client";

import { useState } from "react";
import Link from "next/link";
import { useMotionValueEvent, useScroll } from "framer-motion";

import { navConfig, navConfigV2 } from "@/config/site";

import { cn } from "@/lib/utils";

import { Icons } from "@/components/ui/icons";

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
        <Link href="/">
          <Icons.logo className="w-[120px]" />
        </Link>
        <MobileNav items={navConfigV2.mainNav} />
      </div>
    </div>
  );
}

// import Link from "next/link";

// import { navConfig } from "@/config/site";

// import { MainNav } from "@/components/main-nav";
// import { Icons } from "@/components/ui/icons";

// export default function SiteHeader() {
//   return (
//     <div className="absolute top-0 z-50 h-[72px] w-full bg-black">
//       <div className="container flex h-full items-center justify-between px-6 desktop:gap-10">
//         <Link href="/">
//           <Icons.logo className="w-[127px]" />
//         </Link>
//         <MainNav items={navConfig.mainNav} />
//       </div>
//     </div>
//   );
// }
