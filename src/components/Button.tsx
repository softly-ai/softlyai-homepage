import Link from "next/link";
import React from "react";

type Props = React.PropsWithChildren<{
  filled?: boolean;
  disabled?: boolean;
  round?: boolean;
  size?: "small" | "medium" | "large";
  href?: string;
  to?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  target?: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  fontSize?: string;
  gap?: string;
  height?: string;
  width?: string;
  hpadding?: string;
  backgroundColor?: string;
  fullWidth?: boolean;
}>;

function buildClassName(classNameObj: Record<string, any>) {
  return Object.keys(classNameObj)
    .filter((key) => classNameObj[key])
    .map((key) => (typeof classNameObj[key] === "boolean" ? key : classNameObj[key]))
    .join(" ");
}

export default function Button(props: Props) {
  const { filled, disabled, round, size = "medium", startIcon, endIcon } = props;

  const className = buildClassName({
    button: true,
    filled,
    round,
    size,
    disabled,
  });

  const style = {
    ...(props.fontSize ? { fontSize: props.fontSize } : {}),
    ...(props.gap ? { gap: props.gap } : {}),
    ...(props.height ? { height: props.height } : {}),
    ...(props.width ? { width: props.width } : {}),
    ...(props.height && props.round ? { borderRadius: `calc(${props.height} / 2)` } : {}),
    ...(props.hpadding ? { paddingLeft: props.hpadding, paddingRight: props.hpadding } : {}),
    ...(props.backgroundColor ? { backgroundColor: props.backgroundColor } : {}),
  };

  const buttonProps = {
    className,
    style,
    onClick: props.onClick,
    target: props.target,
    ...(props.to ? { as: Link, to: props.to } : { href: props.href }),
  };

  return (
    <a {...buttonProps}>
      {startIcon}
      {props.children}
      {endIcon}
    </a>
  );
}
