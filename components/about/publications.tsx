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
        <h2 className="text-center text-headline4 font-extrabold tracking-[-1.5px] tablet:text-headline3">
          Publications
        </h2>
        <div className="mt-12 space-y-12 tablet:mx-auto tablet:mt-[72px] tablet:max-w-4xl tablet:px-8">
          <ul className="space-y-4 tablet:space-y-0">
            {fixtures.slice(0, 10).map((publication) => (
              <li
                className="flex flex-col gap-1 py-1 tablet:flex-row tablet:gap-4"
                key={publication.title}
              >
                <Link
                  className="text-base font-medium tracking-[-0.8px] hover:underline tablet:flex-1 tablet:truncate"
                  target="_blank"
                  href={publication.link}
                >
                  {publication.title}
                </Link>
                <div className="flex min-w-[100px] shrink-0 items-center gap-1.5 text-xs text-muted-foreground tablet:justify-end">
                  <p>{publication.venueTitle}</p>
                  <span className="font-sans">•</span>
                  <p>{publication.year}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex justify-center">
            <Button className="gap-1" variant="link" asChild>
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
