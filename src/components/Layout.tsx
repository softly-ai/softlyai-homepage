import React from "react";
import AppFooterContainer from "@/containers/AppFooterContainer";
import AppHeaderContainer from "@/containers/AppHeaderContainer";

type Props = React.PropsWithChildren<{}>;

export default function Layout(props: Props) {
  return (
    <div className="flex flex-col h-screen">
      <AppHeaderContainer />
      <main className="flex-grow">{props.children}</main>
      <AppFooterContainer />
    </div>
  );
}
