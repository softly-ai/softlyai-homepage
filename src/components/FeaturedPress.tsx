import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import React from "react";
import ArrowRight from "../../public/icons/arrow-forward-yellow.svg";
import { Press } from "./PressItem";

type Props = React.PropsWithChildren<{ press: Press; imgSrc: StaticImageData }>;
export default function FeaturedPress(props: Props) {
  const { press, imgSrc } = props;
  return (
    <div>
      <div className="app-container py-5 md:flex">
        <Image src={imgSrc} alt={press.title} className="w-full md:flex-1" />
        <div className="text-container gradient-1 py-8 px-5 md:flex-1 md:px-8 md:flex md:flex-col md:items-center md:justify-center">
          <div className="flex flex-col gap-[10px]">
            <p className="text-label font-bold text-yellow100 uppercase md:text-paragraph">featured</p>
            <div className="meta-container flex flex-col gap-5">
              <h2 className="text-headline5 font-bold md:text-headline4">{press.title}</h2>
              <p className="text-label md:text-paragraph">{press.preview}</p>
            </div>
          </div>
          <div className="w-full flex justify-end">
            <Link
              href={press.link}
              className="flex items-center gap-2 font-bold text-yellow500 text-label py-[10px] md:text-paragraph"
              target="_blank"
              rel="noopener noreferrer"
            >
              자세히 보기 <Image className="text-yellow500" src={ArrowRight} alt="arrow forward" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
