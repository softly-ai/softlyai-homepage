import Link from "next/link";

import concatNames from "@/lib/utils";

import { Icons } from "@/components/ui/icons";

import { Button } from "./ui/button";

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
        <span className="text-sm font-medium">{venue}</span>
        <h2 className="text-xl font-semibold tracking-[-0.8px]">{title}</h2>
      </header>
      <div className="flex flex-col gap-4">
        <p
          className="text-xs font-medium text-muted-foreground"
          dangerouslySetInnerHTML={authorNames}
        ></p>
        <p className="hidden text-sm font-light text-secondary-foreground tablet:block">
          {abstract}
        </p>
      </div>
      <div className="flex justify-end">
        <Button className="gap-1" variant="link" size="sm" asChild>
          <Link href={link} rel="noreferrer" target="_blank">
            Read the paper
            <Icons.externalLink className="h-3.5 w-3.5 text-foreground" />
          </Link>
        </Button>
      </div>
    </article>
  );
}
