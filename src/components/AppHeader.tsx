import { IconButton } from "@mui/material";
import Link from "next/link";
import { useState } from "react";

import Hamburger from "./Hamburger";
import Navigation from "./Navigation";

type Props = {
  mobileOpen: boolean;
  onHamburgerClick: () => void;
  onItemHover: (index: number, isHovering: boolean) => void;
};

export default function AppHeader(props: Props) {
  const [hovered, setHovered] = useState(false);
  const handleHover = (isHover: boolean) => setHovered(() => isHover);

  return (
    <header className="flex sticky top-0 bg-bg z-50 h-[60px] md:h-20">
      <div className="app-container w-full flex gap-6 items-center justify-between">
        <Link href="/" className="bg-logo w-[143px] h-7 inline-block bg-no-repeat bg-center" />
        <Navigation isHover={hovered} onHoverChange={handleHover} />
        <IconButton className="block md:hidden" onClick={props.onHamburgerClick}>
          <Hamburger isOpen={props.mobileOpen} className="text-gray000" />
        </IconButton>
      </div>
    </header>
  );
}
