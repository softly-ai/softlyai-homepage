import React from "react";
import AppHeaderContainer from "@/containers/AppHeaderContainer";

type Props = React.PropsWithChildren<{}>;

export default function Layout(props: Props) {
  return (
    <>
      <AppHeaderContainer />
      <main>{props.children}</main>
    </>
  );
}
