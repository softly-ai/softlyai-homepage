import Image, { StaticImageData } from "next/image";
import React from "react";
import { Press } from "./PressItem";

type Props = React.PropsWithChildren<{ press: Press; imgSrc: StaticImageData }>;
export default function FeaturedPress(props: Props) {
  const { press, imgSrc } = props;
  return (
    <div className="py-5">
      <div className="app-container bp:flex">
        <Image src={imgSrc} alt={press.title} className="w-full bp:flex-1" />
        <div className="text-container gradient-1 py-8 px-5 bp:flex-1 bp:px-8 bp:flex bp:items-center">
          <div className="flex flex-col gap-[10px]">
            <p className="text-label font-bold text-yellow100 uppercase bp:text-paragraph">featured</p>
            <div className="meta-container flex flex-col gap-5">
              <h2 className="text-headline5 font-bold bp:text-headline4">{press.title}</h2>
              <p className="text-label bp:text-paragraph">{press.preview}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
