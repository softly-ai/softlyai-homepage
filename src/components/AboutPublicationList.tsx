import React from "react";
import ArrowRight from "./ArrowRight";
import HomePublicationItem, { Publication } from "./HomePublicationItem";
import NavigationLink from "./NavigationLink";

type Props = React.PropsWithChildren<{ publications: Publication[] }>;

export default function AboutPublicationList(props: Props) {
  return (
    <div>
      <div className="app-container py-5 flex flex-col gap-5 md:py-0 md:flex-row md:gap-20 ">
        <div className="flex flex-col gap-2 md:shrink-0">
          <h3 className="text-headline4 font-extrabold md:text-headline3">Our Publications</h3>
          <NavigationLink to="/publications" colored icon={<ArrowRight />}>
            모든 논문 보기
          </NavigationLink>
        </div>
        <div>
          {props.publications.map((publication) => (
            <HomePublicationItem key={publication.title} publication={publication} />
          ))}
        </div>
      </div>
    </div>
  );
}
