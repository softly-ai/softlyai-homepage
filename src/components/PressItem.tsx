import React from "react";
import ArrowRight from "./ArrowRight";
import NavigationLink from "./NavigationLink";

export type Press = {
  title: string;
  date: string;
  link: string;
  preview: string;
};
type Props = React.PropsWithChildren<{ press: Press }>;

export default function PressItem(props: Props) {
  const { press } = props;
  return (
    <div className="flex flex-col">
      <div className="border-b border-b-gray700">
        <div className="pt-7 md:py-[48px] px-5 flex flex-col gap-5">
          <div className="flex flex-col gap-5 items-start justify-between md:flex-row">
            <div className="flex flex-col gap-2">
              <h2 className="text-headline4 font-medium">{press.title}</h2>
              <p className="text-label font-bold text-gray400">{press.date}</p>
            </div>
            <NavigationLink colored href={press.link} target="blank" icon={<ArrowRight />}>
              자세히 보기
            </NavigationLink>
          </div>
          <div>
            <p className="hidden md:block">{press.preview}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
