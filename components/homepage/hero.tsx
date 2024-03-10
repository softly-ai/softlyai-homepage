import Link from "next/link";

import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";

interface HomepageHeroProps {}

export function HomepageHero(props: HomepageHeroProps) {
  return (
    <Section className="pb-14 pt-[90px] tablet:pb-20 tablet:pt-[140px]">
      <div className="container flex flex-col items-center">
        <div className="inline-flex gap-1 rounded-sm bg-muted px-3 py-1.5 text-xs">
          <span className="font-bold text-card-foreground">
            &times;1.5 better than
          </span>
          ChatGPT
        </div>
        <div className="text-group mt-9 tablet:mt-10">
          <h2 className="text-balance text-center text-headline2 font-extrabold tracking-[-1.5px] tablet:text-headline1">
            AI Associates <span className="block">for Professionals</span>
          </h2>
          <p className="mt-7 text-balance text-center text-sm font-light tablet:mt-8">
            Start streamlining your workflows
            <span className="block">
              and focus on what matters the most with our AI associates
            </span>
          </p>
        </div>
        <div className="mt-14 flex flex-col gap-2 tablet:mt-[60px] tablet:flex-row tablet:gap-4">
          <Button size="sm" variant="dark" asChild>
            <Link href="/ai-clinic-coordinator">For Healthcare Providers</Link>
          </Button>
          <Button size="sm" variant="dark" asChild>
            <Link
              href="https://ai-lookup.softly.ai/?utm_source=homepage&utm_medium=navigation&utm_campaign=ai-lookup"
              target="_blank"
            >
              For Finance Professionals
            </Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
