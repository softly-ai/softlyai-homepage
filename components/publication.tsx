import concatNames from "@/lib/utils";

import { Icons } from "@/components/ui/icons";
import { TextLink } from "@/components/ui/link";

interface PublicationProps {
  venue: string;
  title: string;
  authors: string[];
  abstract: string;
  link: string;
}

export function Publication({
  venue,
  title,
  authors,
  abstract,
  link,
}: PublicationProps) {
  const authorNames = { __html: concatNames(authors!).join(", ") };

  return (
    <article className="space-y-4">
      <header className="flex flex-col gap-1">
        <span className="text-2 font-medium">{venue}</span>
        <h2 className="text-5 font-semibold">{title}</h2>
      </header>
      <div className="flex flex-col gap-4">
        <p
          className="text-1 font-normal text-muted-foreground"
          dangerouslySetInnerHTML={authorNames}
        ></p>
        <p className="hidden text-1 font-light text-muted-foreground tablet:block">
          {abstract}
        </p>
      </div>
      <div className="flex justify-end">
        <TextLink
          className="font-medium"
          variant="underline"
          href={link}
          rel="noreferrer"
          target="_blank"
        >
          Read the paper
          <Icons.externalLink className="h-4 w-4 shrink-0 stroke-[1.2px] text-foreground" />
        </TextLink>
      </div>
    </article>
  );
}
