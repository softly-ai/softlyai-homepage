import { SvgIcon } from "@mui/material";
import React from "react";

export default function ArrowRight(props: React.ComponentProps<typeof SvgIcon>) {
  return (
    <SvgIcon {...props} fontSize="small">
      <path d="M12 4L10.59 5.41L16.17 11H4V13H16.17L10.59 18.59L12 20L20 12L12 4Z" />
    </SvgIcon>
  );
}
