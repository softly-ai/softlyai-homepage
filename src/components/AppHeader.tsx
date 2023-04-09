import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/types";
import Close from "../../public/icons/close.svg";
import Hamburger from "../../public/icons/hamburger.svg";
import Logo from "../../public/images/logo.svg";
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
      <div className="app-container py-4 flex gap-6 items-center justify-between">
        <h1 className="flex-0">
          <Link href="/">
            <Image src={Logo} alt="SoftlyAI" width={126} />
          </Link>
        </h1>
        <nav className="hidden md:flex grow items-center justify-between">
          <div className="flex items-center">
            {props.navItems.map((nav, index) => (
              <NavItem key={nav.label} index={index} onHover={props.onItemHover} {...nav} />
            ))}
          </div>
          <Link
            href="https://99w83yas2g4.typeform.com/to/wG9Yeh2p"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-2 px-4 font-bold rounded outline-none text-gray900 hover:cursor-pointer bg-yellow500"
          >
            AI 도입 문의하기
          </Link>
        </nav>
        <button type="button" className="flex md:hidden" onClick={props.onHamburgerClick}>
          <Image src={hamburgerSrc} alt="hamburger" width={28} />
        </button>
      </div>
    </header>
  );
}
