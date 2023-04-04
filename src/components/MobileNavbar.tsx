import React from "react";
import { Navigation } from "@/types";
import MobileNavItem from "./MobileNavItem";

type Props = React.PropsWithChildren<{
  navItems: Navigation[];
  onItemExpand: (index: number, isHovering: boolean) => void;
}>;

export default function MobileNavbar(props: Props) {
  const navItems = props.navItems.map((nav, index) => (
    <MobileNavItem key={nav.label} index={index} onItemExpand={props.onItemExpand} {...nav} />
  ));

  return (
    <div className="z-50 fixed top-[60px] right-0 h-full w-full p-4 bg-[#1b1a17]">
      <nav className="flex flex-col py-2 px-16 font-bold">{navItems}</nav>
    </div>
  );
}
