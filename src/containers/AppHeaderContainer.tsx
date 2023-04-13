import React, { useEffect, useState } from "react";
import AppHeader from "@/components/AppHeader";
import MobileNavbar from "@/components/MobileNavbar";

export default function AppHeaderContainer() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);

  const handleHamburgerClick = () => setIsMobileOpen((prev) => !prev);
  const handleMobileExpand = () => setIsMobileExpanded((prev) => !prev);
  const handlePageChange = () => {
    setIsMobileOpen(() => false);
    setIsMobileExpanded(() => false);
  };

  useEffect(() => {
    const isLocked = document.body.classList.contains("locked");

    if (isMobileOpen && !isLocked) {
      document.body.classList.add("locked");
    }

    return () => document.body.classList.remove("locked");
  }, [isMobileOpen]);

  return (
    <>
      <AppHeader mobileOpen={isMobileOpen} onHamburgerClick={handleHamburgerClick} />
      {isMobileOpen && (
        <MobileNavbar
          mobileExpand={isMobileExpanded}
          onItemExpand={handleMobileExpand}
          onLinkClick={handlePageChange}
        />
      )}
    </>
  );
}
