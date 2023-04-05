import Image, { StaticImageData } from "next/image";
import React from "react";

type Props = React.PropsWithChildren<{ image: StaticImageData; title: string; description: string }>;

export default function StrenghtCard(props: Props) {
  const { image, title, description } = props;

  return (
    <div className="rounded-lg border border-gray800">
      <div className="py-6 px-5 flex flex-col items-center gap-6">
        <div className="relative bg-[#424242] w-[72px] h-[72px] flex items-center justify-center rounded-full">
          <Image src={image} alt={title} />
        </div>
        <div className="flex flex-col gap-4 text-center">
          <h4 className="text-headline5 font-bold gradient-2 labtop:text-headline4">{title}</h4>
          <p className="text-label font-medium labtop:text-paragraph">{description}</p>
        </div>
      </div>
    </div>
  );
}
