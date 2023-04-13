import { SvgIcon } from "@mui/material";
import React from "react";

export default function Chevron(props: React.ComponentProps<typeof SvgIcon>) {
  return (
    <SvgIcon {...props}>
      <path d="M16.59 8.29504L12 12.875L7.41 8.29504L6 9.70504L12 15.705L18 9.70504L16.59 8.29504Z" />
    </SvgIcon>
  );
}
