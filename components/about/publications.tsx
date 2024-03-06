import Link from "next/link";
import fixtures from "@/fixtures/publication";

import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";

interface AboutPublicationsProps {}

export function AboutPublications(props: AboutPublicationsProps) {
  return (
    <Section>
      <div className="container">
        <h2 className="text-center text-headline2 font-extrabold tracking-[-1.5px]">
          News
        </h2>
        <div className="mx-auto mt-[72px] flex max-w-[896px] flex-col gap-12 px-8">
          <ul>
            {fixtures.slice(0, 10).map((publication) => (
              <li
                className="flex items-center justify-between gap-4 py-1"
                key={publication.title}
              >
                <Link
                  className="flex-1 truncate font-kr text-base font-medium leading-7 tracking-[-0.6px] text-foreground hover:underline"
                  target="_blank"
                  href={publication.link}
                >
                  {publication.title}
                </Link>
                <div className="flex min-w-[100px] shrink-0 items-center justify-end gap-1.5 font-kr text-xs text-muted-foreground">
                  <p className="font-kr text-sm font-light leading-5 tracking-[-0.05px] text-secondary-foreground">
                    {publication.venueTitle}
                  </p>
                  <span>•</span>
                  <p className="font-kr text-sm font-light leading-5 tracking-[-0.05px] text-secondary-foreground">
                    {publication.year}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex justify-center">
            <Button variant="link" asChild>
              <Link href="/publications">
                논문 더보기
                <Icons.arrowRight className="h-3.5 w-3.5 text-foreground" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
