import React from "react";
import PressItem, { Press } from "./PressItem";

type Props = React.PropsWithChildren<{ presses: Press[] }>;
export default function PressList(props: Props) {
  return (
    <div className="my-10 md:my-20">
      <div className="app-container md:flex md:flex-col md:gap-20">
        {props.presses.map((press) => (
          <PressItem key={press.title} press={press} />
        ))}
      </div>
    </div>
  );
}
