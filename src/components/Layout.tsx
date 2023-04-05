import React from "react";
import AppFooterContainer from "@/containers/AppFooterContainer";
import AppHeaderContainer from "@/containers/AppHeaderContainer";

type Props = React.PropsWithChildren<{}>;

export default function Layout(props: Props) {
  return (
    <div>
      <AppHeaderContainer />
      <main className="flex flex-col gap-[60px] labtop:gap-[150px]">{props.children}</main>
      <AppFooterContainer />
    </div>
  );
}
