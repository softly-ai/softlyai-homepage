import Image, { StaticImageData } from "next/image";
import React from "react";

type Props = React.PropsWithChildren<{
  imgSrc: StaticImageData;
  title: string;
  subTitle: string;
  description: string;
  direction: "left" | "right";
}>;

export default function StepCard(props: Props) {
  const { imgSrc, title, subTitle, description, direction } = props;

  return (
    <div>
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-[100px]">
        <div className="flex flex-col gap-[10px] md:flex-1 md:gap-5">
          <header className="flex flex-col gap-[2px]">
            <p className="subtitle text-label">{subTitle}</p>
            <p className="text-headline5 font-bold md:text-headline3">{title}</p>
          </header>
          <p className="text-label text-gray200 md:text-paragraph font-medium">{description}</p>
        </div>
        <div className={`order-first relative md:flex-1 ${direction === "right" && "md:order-2"}`}>
          <Image src={imgSrc} alt={title} />
        </div>
      </div>
    </div>
  );
}
