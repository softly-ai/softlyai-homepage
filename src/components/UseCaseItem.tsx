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
    <div className="flex flex-col gap-5">
      <Image src={imgSrc} alt={name} />
      <div className="flex flex-col gap-[10px]">
        <h3 className="text-headline5 font-bold text-gray000 labtop:font-extrabold">{name}</h3>
        <p className="text-label text-gray200 labtop:text-paragraph">{description}</p>
      </div>
    </div>
  );
}
