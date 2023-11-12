"use client";

import { useState } from "react";
import Link from "next/link";
import { MainNavItem, NavItemWithDetails } from "@/types";

import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";

import HoverPopover from "./hover-popover";
import MainNavigationItem from "./main-nav-item";

interface MainNavProps {
  items: MainNavItem[];
}

export function MainNav({ items }: MainNavProps) {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  return (
    <div className="desktop:w-full">
      <div className="hidden desktop:flex desktop:justify-between">
        <nav className="flex items-center gap-2 px-4 py-2 font-medium">
          {items.map((item: MainNavItem, index) => {
            if (!("subItems" in item)) {
              return (
                <div key={index} className="px-4 font-medium">
                  <Link href="">Careers</Link>
                </div>
              );
            }

            return (
              <HoverPopover
                popOverTrigger={
                  <div className="flex items-center gap-2 px-4 py-2 font-medium">
                    <p>{item.title}</p>{" "}
                    <Icons.chevronDown width={16} height={16} />
                  </div>
                }
                popOverContent={item.subItems.map(
                  (subItem: NavItemWithDetails) => (
                    <MainNavigationItem
                      key={index}
                      title={subItem.title}
                      description={subItem.description}
                      href={subItem.href}
                      comingSoon={subItem.comingSoon}
                      disabled={subItem.disabled}
                    />
                  ),
                )}
                popOverContentClassName="flex w-[283px] flex-col gap-3 border-[1px] border-zinc-800 bg-zinc-900 p-4 shadow-md"
              />
            );
          })}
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
