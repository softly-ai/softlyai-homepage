import { SvgIcon } from "@mui/material";
import React from "react";

type Props = React.ComponentProps<typeof SvgIcon> & { isOpen: boolean };

export default function Hamburger(props: Props) {
  const { isOpen, ...rest } = props;
  if (!props.isOpen) {
    return (
      <SvgIcon {...rest}>
        <path d="M20 16V18H4V16H20ZM20 11V13H4V11H20ZM20 6V8H4V6H20Z" />
      </SvgIcon>
    );
  }

  return (
    <SvgIcon {...rest}>
      <path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z" />
    </SvgIcon>
  );
}
