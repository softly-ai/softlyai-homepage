import Link from "next/link";

import { Icons } from "@/components/ui/icons";

interface NewsProps {
  publishedAt: string;
  title: string;
  link: string;
}

export function News({ publishedAt, title, link }: NewsProps) {
  return (
    <article className="space-y-4 py-6">
      <span className="text-sm leading-6 text-muted-foreground desktop:text-base">
        {publishedAt}
      </span>
      <h2 className="text-card-foreground break-keep text-lg font-semibold desktop:text-[22px]">
        {title}
      </h2>
      <Link
        href={link}
        rel="noreferrer"
        target="_blank"
        className="group inline-flex py-2 text-sm text-primary-foreground hover:underline desktop:text-base"
      >
        더보기{" "}
        <Icons.arrowUpRight className="h-4 w-4 text-primary-foreground transition-transform group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
