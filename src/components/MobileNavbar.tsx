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

  navItems.unshift(<MobileNavItem key="홈" index={0} onItemExpand={props.onItemExpand} label="홈" url="/" />);
  return (
    <div className="z-50 fixed top-20 left-0 h-full w-full py-4 bg-[#1b1a17]">
      <nav className="flex flex-col py-6 px-16 font-bold">{navItems}</nav>
    </div>
  );
}
