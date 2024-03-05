import Link from "next/link";

import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";

interface HomepageHeroProps {}

export function HomepageHero(props: HomepageHeroProps) {
  return (
    <Section className="pb-20 pt-[140px]">
      <div className="container flex flex-col items-center">
        <div className="inline-flex gap-1.5 rounded-sm bg-muted px-3 py-1.5 text-xs font-normal">
          <span className="bg-gradient-to-r from-[#282828] to-[#0C0A09]/85 bg-clip-text font-bold text-transparent">
            &times;1.5 better than
          </span>
          ChatGPT
        </div>
        <div className="text-group mt-10">
          <h2 className="max-w-2xl text-balance text-center text-4xl font-extrabold leading-none tracking-[-1.5px] tablet:text-[60px]">
            AI Associates for Professionals
          </h2>
          <p className="mt-8 text-balance text-center text-sm font-light text-foreground">
            Start an information-intensive and engaging conversation
            <span className="block">with your custom AI</span>
          </p>
        </div>
        <div className=" mt-10 flex flex-col gap-2 tablet:mt-[60px] tablet:flex-row tablet:gap-4">
          <Button size="sm" asChild variant="dark">
            <Link href="/ai-clinic-coordinator">For Healthcare Providers</Link>
          </Button>
          <Button size="sm" asChild variant="dark">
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
