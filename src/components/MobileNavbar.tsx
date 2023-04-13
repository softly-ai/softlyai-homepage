import React from "react";

import MobileNavigation from "./MobileNavigation";

type Props = React.PropsWithChildren<{
  mobileExpand: boolean;
  onItemExpand: () => void;
  onLinkClick: () => void;
}>;

export default function MobileNavbar(props: Props) {
  return (
    <div className="z-50 fixed t-[60px] left-0 h-full w-full bg-[#1b1a17] md:hidden">
      <nav className="py-5 px-4">
        <MobileNavigation
          mobileExpand={props.mobileExpand}
          onItemExpand={props.onItemExpand}
          onLinkClick={props.onLinkClick}
        />
      </nav>
    </div>
  );
}
