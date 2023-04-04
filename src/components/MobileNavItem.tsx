import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Navigation } from "@/types";
import ChevronDown from "../../public/icons/chevron-down.svg";
import ChevronUp from "../../public/icons/chevron-up-yellow.svg";

type Props = React.PropsWithChildren<{
  index: number;
  onItemExpand: (index: number, isHovering: boolean) => void;
}> &
  Navigation;

export default function MobileNavItem(props: Props) {
  const { label, url, subNavItems, isExpanded, isExtrenal, onItemExpand, index } = props;
  const ChevronImage = isExpanded ? ChevronUp : ChevronDown;

  return (
    <div className="py-2">
      {url ? (
        <span className="w-full flex items-center justify-center">
          <Link href={url} target={isExtrenal ? "_blank" : ""} rel={isExtrenal ? "noopener noreferrer" : ""}>
            {label}
          </Link>
        </span>
      ) : (
        <button
          type="button"
          className={`w-full flex items-center justify-center ${isExpanded && "text-yellow500"}`}
          onClick={() => onItemExpand(index, !isExpanded)}
        >
          {label} {subNavItems && <Image src={ChevronImage} alt="chevron" width={24} />}
        </button>
      )}
      {isExpanded && subNavItems && (
        <div
          className="w-full flex flex-col items-center justify-center py-2 mt-3 gap-2
        border border-l-0 border-r-0 border-gray700 mb-6"
        >
          {subNavItems.map((item, index) => (
            <div key={index} className="py-2">
              <Link className="text-gray200 text-paragraph font-medium" href={item.url!}>
                {item.label}
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
