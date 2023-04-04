import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import AppHeader from "@/components/AppHeader";
import MobileNavbar from "@/components/MobileNavbar";
import routes from "@/routes";
import { Navigation } from "@/types";

export default function AppHeaderContainer() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [navigation, setNavigation] = useState<Navigation[]>(routes);
  const { pathname } = useRouter();

  const handleHamburgerClick = () => setIsMobileOpen((prev) => !prev);
  const handleNavExpand = (index: number, isHovering: boolean) =>
    setNavigation((prevNavigation) =>
      prevNavigation.map((navItem, i) => (i !== index ? navItem : { ...navItem, isExpanded: isHovering })),
    );

  useEffect(() => {
    setIsMobileOpen(() => false);
  }, [pathname]);

  useEffect(() => {
    const isLocked = document.body.classList.contains("locked");

    if (isMobileOpen && !isLocked) {
      document.body.classList.add("locked");
    }

    return () => document.body.classList.remove("locked");
  }, [isMobileOpen]);

  return (
    <>
      <AppHeader
        navItems={navigation}
        mobileOpen={isMobileOpen}
        onHamburgerClick={handleHamburgerClick}
        onItemHover={handleNavExpand}
      />
      {isMobileOpen && <MobileNavbar navItems={navigation} onItemExpand={handleNavExpand} />}
    </>
  );
}
