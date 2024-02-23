"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

interface MobileNavProps {}

export function MobileNav(props: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleHamburgerClick = () => setIsOpen((prev) => !prev);

  return (
    <>
      <button
        onClick={handleHamburgerClick}
        aria-label={isOpen ? "Open menu" : "Close menu"}
        className="flex h-8 w-8 select-none items-center justify-center rounded-full border bg-transparent transition-colors"
      >
        <div
          className={cn(
            "absolute h-[1.5px] w-3.5 -translate-y-1 bg-gray-500 transition-transform",
            isOpen && "translate-y-0 rotate-45 scale-x-110",
          )}
        ></div>
        <div
          className={cn(
            "absolute h-[1.5px] w-3.5 translate-y-1 bg-gray-500 transition-transform",
            isOpen && "translate-y-0 -rotate-45 scale-x-110",
          )}
        ></div>
      </button>
    </>
  );
}
// import Link from "next/link";
// import { NavItem } from "@/types";

// import MobileNavigationItem from "@/components/mobile-nav-item";
// import { Accordion } from "@/components/ui/accordion";
// import { Button } from "@/components/ui/button";

// type MainNavProps = {
//   items: NavItem[];
//   onClick: () => void;
// };

// export default function MobileNav({ items, onClick }: MainNavProps) {
//   return (
//     <div className="fixed inset-x-0 top-[72px] z-50 bg-[#131315] desktop:hidden">
//       <div className="container flex h-screen flex-col items-center justify-start">
//         <Accordion className="w-full" type="single" collapsible>
//           {items.map((navItem, index) => (
//             <MobileNavigationItem onClick={onClick} key={index} {...navItem} />
//           ))}
//         </Accordion>
//         <Button className="mt-6 text-base font-semibold">
//           <Link href="#" className="font-semibold">
//             Start free trial
//           </Link>
//         </Button>
//       </div>
//     </div>
//   );
// }
