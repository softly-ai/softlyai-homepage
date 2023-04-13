import Image, { StaticImageData } from "next/image";
import React from "react";
import ArrowRight from "./ArrowRight";
import NavigationLink from "./NavigationLink";
import { Press } from "./PressItem";

type Props = React.PropsWithChildren<{ press: Press; imgSrc: StaticImageData }>;
export default function FeaturedPress(props: Props) {
  const { press, imgSrc } = props;
  return (
    <div>
      <div className="app-container py-5 md:grid md:grid-cols-2">
        <div className="relative w-full flex item-center justify-center h-[230px] bg-white md:flex-1 md:h-auto">
          <Image src={imgSrc} alt={press.title} style={{ objectFit: "contain" }} />
        </div>
        <div className="text-container gradient-1 py-8 px-5 flex-1 flex flex-col justify-center gap-[10px] md:px-8 ">
          <div className="flex flex-col gap-[10px]">
            <p className="text-label font-bold text-yellow100 uppercase md:text-paragraph">featured</p>
            <div className="meta-container flex flex-col gap-5">
              <h2 className="text-headline5 font-bold md:text-headline4">{press.title}</h2>
              <p className="text-label md:text-paragraph">{press.preview}</p>
            </div>
          </div>
          <div className="w-full flex justify-end">
            <NavigationLink colored href={press.link} target="blank" icon={<ArrowRight />}>
              자세히 보기
            </NavigationLink>
          </div>
        </div>
      </div>
    </div>
  );
}
