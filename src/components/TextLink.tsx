import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";

type Props = React.PropsWithChildren<{
  href: string;
  plain?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  target?: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  fontSize?: string;
  gap?: string;
}>;

export default function TextLink(props: Props) {
  const router = useRouter();
  const currentRoute = router.pathname;

  const { startIcon, endIcon, plain } = props;
  const isActive = !plain && currentRoute === props.href;

  const style = {
    ...(props.fontSize ? { fontSize: props.fontSize } : {}),
    ...(props.gap ? { gap: props.gap } : {}),
  };

  const buttonProps = {
    style,
    onClick: props.onClick,
    target: props.target,
    href: props.href,
  };

  return (
    <Link
      className={`py-[10px] flex gap-[2px] ${isActive && "text-yellow500"} hover:text-gray400 transition-colors`}
      {...buttonProps}
    >
      {startIcon}
      {props.children}
      {endIcon}
    </Link>
  );
}
