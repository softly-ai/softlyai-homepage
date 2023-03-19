import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Navigation } from "@/types";
import ChevronDown from "../../public/icons/chevron-down.svg";

type Props = React.PropsWithChildren<{
  index: number;
  onHover: (index: number, isHovering: boolean) => void;
}> &
  Navigation;

export default function NavItem(props: Props) {
  const { label, url, subNavItems, isExpanded, isExtrenal, onHover, index } = props;

  const navItemContent = url ? (
    <Link href={url} target={isExtrenal ? "_blank" : ""} rel={isExtrenal ? "noopener noreferrer" : ""}>
      {props.label}
    </Link>
  ) : (
    <>
      {label} <Image src={ChevronDown} alt="chevron" width={24} />
    </>
  );

  return (
    <div
      className="nav-item px-3 hover:cursor-pointer"
      onMouseEnter={() => onHover(index, true)}
      onMouseLeave={() => onHover(index, false)}
    >
      <div className="py-3 flex items-center relative font-bold">
        {navItemContent}
        {subNavItems && isExpanded && <NavItemExpanded navItems={subNavItems} />}
      </div>
    </div>
  );
}

type NavItemExpandedProps = React.PropsWithChildren<{ navItems: Navigation[] }>;
function NavItemExpanded(props: NavItemExpandedProps) {
  const navList = props.navItems.map((nav) => (
    <div key={nav.label} className="p-2">
      <Link href={nav.url!}>{nav.label}</Link>
    </div>
  ));

  return <div className="absolute top-12 left-0 bg-gray800 rounded p-2 flex flex-col gap-1 font-bold">{navList}</div>;
}
