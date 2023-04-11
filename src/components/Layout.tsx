import React from "react";
import AppFooterContainer from "@/containers/AppFooterContainer";
import AppHeaderContainer from "@/containers/AppHeaderContainer";

type Props = React.PropsWithChildren<{}>;

export default function Layout(props: Props) {
  return (
    <div>
      <AppHeaderContainer />
      <main className="flex flex-col gap-[60px] md:gap-[100px]">{props.children}</main>
      <AppFooterContainer />
    </div>
  );
}
