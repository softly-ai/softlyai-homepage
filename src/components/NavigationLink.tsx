import Link from "next/link";
import React from "react";
import { buildClassName } from "@/utils/classname";

type Props = React.PropsWithChildren<{
  href?: string;
  to?: string;
  target?: string;
  icon?: React.ReactNode;
  exact?: boolean;
  disabled?: boolean;
  colored?: boolean;
  onClick?: () => void;
}>;

export default function NavigationLink(props: Props) {
  const { disabled, colored } = props;

  const baseClassName =
    "text-label shrink-0 relative py-[10px] font-bold hover:text-gray500 transition md:text-paragraph";
  const className = buildClassName(baseClassName, { disabled, colored });

  const body = (
    <div className="flex items-center gap-[2px]">
      {props.children}
      {props.icon && props.icon}
    </div>
  );

  if (props.to) {
    return (
      <Link href={props.to} className={className} onClick={props.onClick}>
        {body}
      </Link>
    );
  }

  return (
    <Link href={props.href!} target={props.target} className={className} onClick={props.onClick}>
      {body}
    </Link>
  );
}
