import React from "react";
import Button from "./Button";
import Chevron from "./Chevron";
import NavigationLink from "./NavigationLink";

type Props = React.PropsWithChildren<{ isHover: boolean; onHoverChange: (isHover: boolean) => void }>;

export default function Navigation(props: Props) {
  const routeContent = (
    <>
      <NavigationLink to="/solutions">AI 솔루션</NavigationLink>
      <NavigationLink to="/publications">논문</NavigationLink>
      <NavigationLink href="https://blog.softly.ai" target="blank">
        블로그
      </NavigationLink>
    </>
  );

  const expandedContent = (
    <div className="bg-gray800 absolute top-10 left-0 rounded flex flex-col p-2 px-4 font-bold min-w-[120px] drop-shadow-lg">
      <NavigationLink to="/about">회사 소개</NavigationLink>
      <NavigationLink href="https://careers.softly.ai" target="blank">
        채용
      </NavigationLink>
      <NavigationLink to="/press">회사 소식</NavigationLink>
    </div>
  );

  const companyContent = (
    <div
      className="py-4 hover:cursor-pointer"
      onMouseEnter={() => props.onHoverChange(true)}
      onMouseLeave={() => props.onHoverChange(false)}
    >
      <div className="relative">
        <NavigationLink to="/about" icon={<Chevron />}>
          회사
        </NavigationLink>
        {props.isHover && expandedContent}
      </div>
    </div>
  );

  return (
    <nav className="hidden md:flex grow items-center justify-between">
      <div className="flex items-center gap-5">
        {routeContent}
        {companyContent}
      </div>
      <Button filled round size="small" href="https://195cgp443hh.typeform.com/to/Gl4kaMrY" target="_blank">
        AI 도입 문의하기
      </Button>
    </nav>
  );
}
