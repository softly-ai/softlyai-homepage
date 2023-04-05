import React from "react";

export type Publication = {
  venue: string;
  title: string;
  date?: string;
  authors?: string[];
  abstract?: string;
  link?: string;
};

type Props = React.PropsWithChildren<{ publication: Publication }>;

export default function HomePublicationItem(props: Props) {
  const { venue, title } = props.publication;

  return (
    <div className="p-5 flex flex-col gap-[6px] border-b border-gray700 md:grow md:basis-1/3">
      <p className="text-label font-bold text-yellow200 uppercase">{venue}</p>
      <p className="text-headline5 font-medium text-gray200">{title}</p>
    </div>
  );
}
