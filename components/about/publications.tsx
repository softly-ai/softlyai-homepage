import Link from "next/link";
import fixtures from "@/fixtures/publication";

import { Section } from "@/components/section";
import { Icons } from "@/components/ui/icons";
import { TextLink } from "@/components/ui/link";

interface AboutPublicationsProps {}

export function AboutPublications(props: AboutPublicationsProps) {
  return (
    <Section>
      <div className="container">
        <h2 className="text-center text-7 font-extrabold tablet:text-8">
          Publications
        </h2>
        <div className="mt-7 space-y-6 tablet:mx-auto tablet:mt-10 tablet:max-w-4xl tablet:space-y-8 tablet:px-6">
          <ul className="space-y-4 tablet:space-y-0">
            {fixtures.slice(0, 10).map((publication) => (
              <li
                className="flex flex-col gap-1 tablet:flex-row tablet:gap-4 tablet:py-1"
                key={publication.title}
              >
                <TextLink
                  variant="underline"
                  size="lg"
                  className="tablet:flex-1 tablet:truncate"
                  target="_blank"
                  href={publication.link}
                >
                  {publication.title}
                </TextLink>
                <div className="flex items-center gap-1 text-1 text-muted-foreground tablet:min-w-[100px] tablet:justify-end">
                  <p>{publication.venueTitle}</p>
                  <span>•</span>
                  <p>{publication.year}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex justify-center">
            <TextLink
              className="font-medium"
              variant="underline"
              href="/publications"
            >
              논문 더보기
              <Icons.arrowRight className="size-4 stroke-[1.2px]" />
            </TextLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
