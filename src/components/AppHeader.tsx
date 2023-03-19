import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/types";
import Close from "../../public/icons/close.svg";
import Hamburger from "../../public/icons/hamburger.svg";
import Logo from "../../public/images/logo.png";
import NavItem from "./NavItem";

type Props = {
  navItems: Navigation[];
  mobileOpen: boolean;
  onHamburgerClick: () => void;
  onItemHover: (index: number, isHovering: boolean) => void;
};

export default function AppHeader(props: Props) {
  const hamburgerSrc = props.mobileOpen ? Close : Hamburger;

  return (
    <header>
      <div className="container mx-auto p-4 flex gap-6 items-center justify-between">
        <h1 className="flex-0">
          <Link href="/">
            <Image src={Logo} alt="SoftlyAI" width={126} />
          </Link>
        </h1>
        <nav className="hidden md:flex grow items-center justify-between">
          <div className="flex">
            {props.navItems.map((nav, index) => (
              <NavItem key={nav.label} index={index} onHover={props.onItemHover} {...nav} />
            ))}
          </div>
          <Link href="/" legacyBehavior>
            <a className="button cta">Talk to Sales</a>
          </Link>
        </nav>
        <button type="button" className="flex md:hidden" onClick={props.onHamburgerClick}>
          <Image src={hamburgerSrc} alt="hamburger" width={28} />
        </button>
      </div>
    </header>
  );
}
