import Link from "next/link";

import concatNames from "@/lib/utils";

import { Button } from "@/components/ui/button";

import { Icons } from "./ui/icons";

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
    <article className="space-y-4 py-6">
      <span className="text-sm leading-6 text-zinc-300 desktop:text-base">
        {venue}
      </span>
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-white desktop:text-2xl">
          {title}
        </h2>
        <p
          className="text-xs font-medium leading-5 text-zinc-400 desktop:text-sm"
          dangerouslySetInnerHTML={authorNames}
        ></p>
      </div>
      <p className="hidden text-sm leading-6 text-zinc-300 desktop:block">
        {abstract}
      </p>
      <Link
        href={link}
        rel="noreferrer"
        target="_blank"
        className="group inline-flex py-2 text-sm text-yellow-200 hover:underline desktop:text-base"
      >
        더보기{" "}
        <Icons.arrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
