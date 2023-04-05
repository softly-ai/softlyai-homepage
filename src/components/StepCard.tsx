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
      <div className="flex flex-col gap-5 labtop:flex-row labtop:items-center labtop:gap-[100px]">
        <div className="flex flex-col gap-[10px] labtop:flex-1 labtop:gap-5">
          <header className="flex flex-col gap-[2px]">
            <p className="subtitle text-label">{subTitle}</p>
            <p className="text-headline5 font-bold labtop:text-headline3">{title}</p>
          </header>
          <p className="text-label text-gray200 labtop:text-paragraph font-medium">{description}</p>
        </div>
        <div className={`order-first relative labtop:flex-1 ${direction === "right" && "labtop:order-2"}`}>
          <Image src={imgSrc} alt={title} />
        </div>
      </div>
    </div>
  );
}
