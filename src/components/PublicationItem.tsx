/* eslint-disable react/no-danger */
import React from "react";

import concatNames from "@/utils/concatNames";
import ArrowRight from "./ArrowRight";
import { Publication } from "./HomePublicationItem";

import NavigationLink from "./NavigationLink";

type Props = React.PropsWithChildren<{ publication: Publication }>;

export default function PublicationItem(props: Props) {
  const { venue, title, authors, date, link, abstract } = props.publication;

  const authorNames = { __html: concatNames(authors!).join(", ") };

  return (
    <div className="flex flex-col">
      <div className="border-b border-gray700">
        <div className="pt-7 md:py-[44px] px-5 flex flex-col gap-5">
          <div className="flex items-start justify-between flex-col gap-5 md:flex-row">
            <div className="flex flex-col gap-2">
              <span className="text-label md:text-headline5 text-yellow100 font-bold uppercase">{venue}</span>
              <h2 className="text-headline5 md:text-headline3 font-bold">{title}</h2>
              <p className="text-label text-gray400 line-clamp-3" dangerouslySetInnerHTML={authorNames} />
              <p className="text-label text-gray400">{date}</p>
            </div>
            <NavigationLink colored href={link!} target="_blank" icon={<ArrowRight />}>
              자세히 보기
            </NavigationLink>
          </div>
          <div>
            <p className="text-paragraph hidden md:block">{abstract}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
