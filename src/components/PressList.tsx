import React from "react";
import PressItem, { Press } from "./PressItem";

type Props = React.PropsWithChildren<{ presses: Press[] }>;
export default function PressList(props: Props) {
  return (
    <div>
      <div className="app-container">
        {props.presses.map((press) => (
          <PressItem key={press.title} press={press} />
        ))}
      </div>
    </div>
  );
}
