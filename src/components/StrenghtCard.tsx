import Image, { StaticImageData } from "next/image";
import React from "react";

type Props = React.PropsWithChildren<{ image: StaticImageData; title: string; description: string }>;

export default function StrenghtCard(props: Props) {
  const { image, title, description } = props;
  return (
    <div className="rounded-lg border border-gray800 md:flex-grow md:flex-shrink-0 md:basis-0">
      <div className="py-5 px-7 flex flex-col gap-6 items-center justify-between h-full">
        <div className="image-container">
          <Image src={image} width={72} alt={title} />
        </div>
        <div className="flex flex-col gap-4 text-center">
          <h4 className="text-headline4 font-bold gradient-2">{title}</h4>
          <p className="font-bold">{description}</p>
        </div>
      </div>
    </div>
  );
}
