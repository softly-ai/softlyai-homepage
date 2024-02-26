import Link from "next/link";

import { Icons } from "@/components/ui/icons";

interface HomepageHeroProps {}

export function HomepageHero(props: HomepageHeroProps) {
  return (
    <section className="py-12 tablet:py-20">
      <div className="container flex flex-col items-center">
        <div className="hero-badge relative w-fit rounded-full bg-[#e0e0e0]/20 px-4 py-2 text-xs leading-3 text-card-foreground tablet:px-5 tablet:py-2.5 tablet:text-sm">
          &times; 1.5 better than &nbsp;
          <span className="bg-gradient-to-r from-[#0C0A09] to-[#282828]/85 bg-clip-text font-bold text-transparent">
            OpenAI
          </span>
        </div>
        <div className="text-group mt-10">
          <h2 className="text-balance text-center text-4xl font-extrabold tracking-tighter tablet:max-w-2xl tablet:text-7xl">
            AI Associates for Professionals
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-balance text-center tracking-tight tablet:text-xl">
            Start an information-intensive and engaging conversation with your
            custom AI
          </p>
        </div>
        <div className="button-group mt-[60px] grid gap-2 text-center tablet:grid-cols-2">
          <Link
            href="/ai-clinic-coordinator"
            className="group inline-flex items-center self-start rounded-md border border-input bg-background px-[34px] py-[14px] text-sm font-medium text-card-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground tablet:text-lg"
          >
            For Healthcare Providers
            <Icons.arrowRight className="h-3 w-3 translate-x-2 text-[#666666] transition-transform group-hover:translate-x-3 tablet:h-4 tablet:w-4" />
          </Link>
          <Link
            href="https://ai-lookup.softly.ai/?utm_source=homepage&utm_medium=navigation&utm_campaign=ai-lookup"
            target="_blank"
            className="group inline-flex items-center self-start rounded-md border border-input bg-background px-[34px] py-[14px] text-sm font-medium text-card-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground tablet:text-lg"
          >
            For Finance Professionals
            <Icons.arrowRight className="h-3 w-3 translate-x-2 text-[#666666] transition-transform group-hover:translate-x-3 tablet:h-4 tablet:w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
