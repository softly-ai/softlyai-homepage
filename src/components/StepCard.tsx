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
      <div className="flex flex-col gap-10 md:flex-row md:items-center">
        <div className="flex flex-col gap-4 md:flex-1 md:gap-6">
          <header>
            <p className="subtitle text-label">{subTitle}</p>
            <p className="text-headline4 font-bold md:text-headline3">{title}</p>
          </header>
          <p className="text-gray200">{description}</p>
        </div>
        <div className={`md:flex-1 ${direction === "left" && "md:order-first"}`}>
          <div className="relative min-h-[400px]">
            <Image src={imgSrc} alt={title} fill style={{ objectFit: "cover" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
