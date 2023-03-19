import React, { useState } from "react";
import AppHeader from "@/components/AppHeader";
import MobileNavbar from "@/components/MobileNavbar";
import { Navigation } from "@/types";

export default function AppHeaderContainer() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [navigation, setNavigation] = useState<Navigation[]>([
    {
      label: "Products",
      isExpanded: false,
      subNavItems: [
        { label: "/detect", url: "/detect" },
        { label: "/extract", url: "/extract" },
        { label: "/moderate", url: "/moderate" },
      ],
    },
    {
      label: "Publications",
      url: "/publications",
    },
    {
      label: "Company",
      isExpanded: false,
      subNavItems: [
        { label: "/About", url: "/about" },
        { label: "/Blog", url: "https://blog.softly.ai", isExtrenal: true },
        { label: "/Careers", url: "https://careers.softly.ai", isExtrenal: true },
        { label: "/Press", url: "/press" },
      ],
    },
  ]);

  const handleHamburgerClick = () => setIsMobileOpen((prev) => !prev);
  const handleNavExpand = (index: number, isHovering: boolean) =>
    setNavigation((prevNavigation) =>
      prevNavigation.map((navItem, i) => (i !== index ? navItem : { ...navItem, isExpanded: isHovering })),
    );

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
