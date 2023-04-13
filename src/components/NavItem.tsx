import Image from "next/image";
import React from "react";
import { Navigation } from "@/types";
import ChevronDown from "../../public/icons/chevron-down.svg";

type Props = React.PropsWithChildren<{
  index: number;
  onHover: (index: number, isHovering: boolean) => void;
}> &
  Navigation;

export default function NavItem(props: Props) {
  const { label, subNavItems, isExpanded, onHover, index } = props;
  // const { label, url, subNavItems, isExpanded, isExtrenal, onHover, index } = props;

  const navItemContent = (
    // url ? (
    // <TextLink href={url} target={isExtrenal ? "_blank" : ""}>
    //   {props.label}
    // </TextLink>
    // ) : (
    <>
      {label} <Image src={ChevronDown} alt="chevron" width={24} />
    </>
  );
  // );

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
  const navList = props.navItems.map(
    (nav) =>
      // <TextLink key={nav.label} href={nav.url!} target={nav.isExtrenal ? "_blank" : ""}>
      nav.label,
    // </TextLink>
  );

  return (
    <div className="bg-gray800 absolute top-12 left-0 rounded flex flex-col p-2 px-4 font-bold min-w-[120px] drop-shadow-lg">
      {navList}
    </div>
  );
}
