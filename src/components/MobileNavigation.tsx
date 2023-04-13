import React from "react";
import Chevron from "./Chevron";
import NavigationLink from "./NavigationLink";

type Props = React.PropsWithChildren<{ mobileExpand: boolean; onItemExpand: () => void; onLinkClick: () => void }>;

export default function MobileNavigation(props: Props) {
  const routeContent = (
    <>
      <NavigationLink onClick={props.onLinkClick} to="/">
        홈
      </NavigationLink>
      <NavigationLink onClick={props.onLinkClick} to="/solutions">
        AI 솔루션
      </NavigationLink>
      <NavigationLink onClick={props.onLinkClick} to="/publications">
        논문
      </NavigationLink>
      <NavigationLink onClick={props.onLinkClick} href="https://blog.softly.ai" target="blank">
        블로그
      </NavigationLink>
    </>
  );

  const exppandedContent = (
    <div
      className={`w-full p-2 flex flex-col items-center border-y border-gray700 ${
        props.mobileExpand ? "block" : "hidden"
      }`}
    >
      <NavigationLink onClick={props.onLinkClick} to="/about">
        회사 소개
      </NavigationLink>
      <NavigationLink onClick={props.onLinkClick} href="https://careers.softly.ai" target="blank">
        채용
      </NavigationLink>
      <NavigationLink onClick={props.onLinkClick} to="/press">
        회사 소식
      </NavigationLink>
    </div>
  );

  const companyContent = (
    <>
      <button
        type="button"
        className={`${
          props.mobileExpand ? "text-yellow300" : ""
        } shrink-0 relative py-[10px] text-paragraph font-bold transition`}
        onClick={props.onItemExpand}
      >
        회사 <Chevron className={`${props.mobileExpand ? "rotate-180" : ""} `} />
      </button>
      {exppandedContent}
    </>
  );

  return (
    <div className="px-[60px] py-2 flex flex-col items-center">
      {routeContent}
      {companyContent}
    </div>
  );
}
