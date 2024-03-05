import Link from "next/link";

import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";

interface HomepageHeroProps {}

export function HomepageHero(props: HomepageHeroProps) {
  return (
    <Section className="tablet:pb-20 tablet:pt-[140px]">
      <div className="container flex flex-col items-center">
        <div className="inline-flex gap-1 rounded-sm bg-muted px-3 py-1.5 text-xs">
          <span className="font-bold text-card-foreground">
            &times;1.5 better than
          </span>
          ChatGPT
        </div>
        <div className="text-group mt-10">
          <h2 className="max-w-2xl text-balance text-center text-headline1 font-extrabold">
            AI Associates for Professionals
          </h2>
          <p className="mt-8 text-balance text-center text-sm font-light">
            Start an information-intensive and engaging conversation
            <span className="block">with your custom AI</span>
          </p>
        </div>
        <div className="mt-[60px] flex gap-4">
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
