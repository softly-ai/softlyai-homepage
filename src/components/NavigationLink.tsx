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

  const baseClassName = "shrink-0 relative py-[10px] text-paragraph font-bold hover:text-gray500 transition";
  const className = buildClassName(baseClassName, { disabled, colored });

  const body = (
    <div className="flex items-center">
      {props.children}
      {props.icon && <div className="ml-1">{props.icon}</div>}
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
