import Image, { StaticImageData } from "next/image";
import React from "react";

export type UseCase = {
  imgSrc: StaticImageData;
  name: string;
  description: string;
};
type Props = React.PropsWithChildren<{ useCase: UseCase }>;

export default function UseCaseItem(props: Props) {
  const { imgSrc, name, description } = props.useCase;
  return (
    <div className="flex flex-col gap-4">
      <Image src={imgSrc} alt={name} />
      <div className="flex flex-col gap-2">
        <h3 className="text-paragraph font-bold text-gray100 md:text-headline5 md:font-extrabold">{name}</h3>
        <p className="text-label text-gray200 md:text-paragraph">{description}</p>
      </div>
    </div>
  );
}
