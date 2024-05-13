import Link from "next/link";

import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";

interface HomepageHeroProps {}

export function HomepageHero(props: HomepageHeroProps) {
  return (
    <Section className="pb-14 pt-[90px] tablet:pb-20 tablet:pt-[140px]">
      <div className="container flex flex-col items-center">
        <div className="inline-flex gap-1 rounded-3 bg-muted px-3 py-1.5 text-1 text-muted-foreground">
          <span className="font-bold">&times;1.5 better than</span>
          ChatGPT
        </div>
        <div className="text-group mt-6 tablet:mt-10">
          <h2 className="tablet:text-headline1 text-balance text-center text-[40px] font-extrabold leading-[44px] tracking-[-0.2px]">
            AI Associates <span className="block">for Professionals</span>
          </h2>
          <p className="mt-5 text-balance text-center text-2 font-light tablet:mt-8">
            Start streamlining your workflows
            <span className="block">
              and focus on what matters the most with our AI associates
            </span>
          </p>
        </div>
        <div className="mt-8 flex flex-col gap-2 tablet:mt-[60px] tablet:flex-row tablet:gap-4">
          <Button size="md" variant="secondary" asChild>
            <Link href="/ai-clinic-coordinator">For Healthcare Providers</Link>
          </Button>
          <Button size="md" variant="secondary" asChild>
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
