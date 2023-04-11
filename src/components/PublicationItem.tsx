import Image from "next/image";
import Link from "next/link";
import React from "react";
import ArrowRight from "../../public/icons/arrow-forward-yellow.svg";
import { Publication } from "./HomePublicationItem";

type Props = React.PropsWithChildren<{ publication: Publication }>;

export default function PublicationItem(props: Props) {
  const { venue, title, authors, date, link, abstract } = props.publication;

  return (
    <div className="flex flex-col">
      <div className="border-b border-gray700">
        <div className="pt-7 md:py-[44px] px-5 flex flex-col gap-5">
          <div className="flex items-start justify-between flex-col gap-5 md:flex-row">
            <div className="flex flex-col gap-2">
              <span className="text-label md:text-headline5 text-yellow100 font-bold uppercase">{venue}</span>
              <h2 className="text-headline5 md:text-headline3 font-bold">{title}</h2>
              <p className="text-label text-gray300">{authors?.join(", ")}</p>
              <p className="text-label text-gray300">{date}</p>
            </div>
            <Link
              href={link!}
              className="flex items-center gap-2 font-bold text-yellow500 text-label md:text-paragraph md:shrink-0"
              target="_blank"
              rel="noopener noreferrer"
            >
              자세히 보기 <Image className="text-yellow500" src={ArrowRight} alt="arrow forward" />
            </Link>
          </div>
          <div>
            <p className="text-paragraph hidden md:block">{abstract}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
