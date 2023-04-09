import React from "react";
import { Publication } from "./HomePublicationItem";
import PublicationItem from "./PublicationItem";

type Props = React.PropsWithChildren<{ publications: Publication[] }>;

export default function PublicationList(props: Props) {
  return (
    <div>
      <div className="app-container py-5 flex flex-col gap-5">
        <h2 className="text-headline4 font-bold md:text-headline2 md:py-10">Our Publications</h2>
        <div className="flex flex-col">
          {props.publications.map((publication) => (
            <PublicationItem key={publication.title} publication={publication} />
          ))}
        </div>
      </div>
    </div>
  );
}
