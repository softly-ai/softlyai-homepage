import Image from "next/image";
import Link from "next/link";
import React from "react";
import ArrowRight from "../../public/icons/arrow-forward-yellow.svg";
import { Publication } from "./HomePublicationItem";

type Props = React.PropsWithChildren<{ publication: Publication }>;

export default function PublicationItem(props: Props) {
  const { venue, title, authors, date, link, abstract } = props.publication;
  return (
    <div className="border-b border-gray700 px-5 py-4 flex flex-col gap-4 md:gap-7">
      <div className="flex flex-col gap-5 pt-3 md:flex-row md:justify-between">
        <div className="flex flex-col gap-2 flex-auto">
          <p className="text-label font-bold text-yellow100 uppercase md:text-headline5">{venue}</p>
          <h2 className="text-headline5 font-extrabold md:text-headline3">{title}</h2>
          <p className="text-label text-gray400">{authors?.join(", ")}</p>
          <p className="text-label text-gray400">{date}</p>
        </div>
        <div className="shrink-0">
          <Link
            href={link!}
            className="flex items-center gap-2 font-bold text-yellow500 text-label md:text-paragraph"
            target="_blank"
            rel="noopener noreferrer"
          >
            자세히 보기 <Image className="text-yellow500" src={ArrowRight} alt="arrow forward" />
          </Link>
        </div>
      </div>
      <div className="hidden md:block">
        <p className="text-paragraph font-medium">{abstract}</p>
      </div>
    </div>
  );
}
