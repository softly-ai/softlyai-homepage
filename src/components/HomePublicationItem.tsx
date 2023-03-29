import React from "react";

export type Publication = {
  venue: string;
  title: string;
  authors?: string[];
  abstract?: string;
  link?: string;
};

type Props = React.PropsWithChildren<{ publication: Publication }>;

export default function HomePublicationItem(props: Props) {
  const { venue, title } = props.publication;

  return (
    <div className="pt-3 pb-4 px-5 flex flex-col gap-2 border-b border-gray700 md:grow md:basis-1/3">
      <p className="text-label font-bold text-yellow200 uppercase">{venue}</p>
      <p className="text-gray200 md:text-headline5">{title}</p>
    </div>
  );
}
