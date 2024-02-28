import Link from "next/link";

import { Badge } from "../ui/badge";

interface HomepageHeroProps {}

export function HomepageHero(props: HomepageHeroProps) {
  return (
    <section className="py-12 tablet:pb-20 tablet:pt-[140px]">
      <div className="container flex flex-col items-center">
        <Badge
          className="rounded-sm px-3 py-1.5 font-normal"
          variant="secondary"
        >
          <span className="bg-gradient-to-r from-[#282828] to-[#0C0A09]/85 bg-clip-text font-bold text-transparent">
            &times;1.5 better than&nbsp;
          </span>
          ChatGPT
        </Badge>
        {/* <div className="hero-badge relative w-fit rounded-full px-4 py-2 text-xs leading-3 text-card-foreground tablet:px-[20px] tablet:py-2 tablet:text-sm">
          &times; 1.5 better than&nbsp;
          <span className="bg-gradient-to-r from-[#0C0A09] to-[#282828]/85 bg-clip-text font-bold text-transparent">
            ChatGPT
          </span>
        </div> */}
        <div className="text-group mt-10 tablet:mt-10">
          <h2 className="text-balance text-center text-4xl font-extrabold tracking-[-1.4px] tablet:max-w-2xl tablet:text-6xl">
            AI Associates for Professionals
          </h2>
          <p className="mx-auto mt-5 text-balance text-center font-light tablet:mt-8 tablet:text-sm">
            Start an information-intensive and engaging conversation <br />
            with your custom AI
          </p>
        </div>
        <div className="button-group mt-[60px] grid gap-2 text-center tablet:grid-cols-2 tablet:gap-4">
          <Link
            href="/ai-clinic-coordinator"
            className="group inline-flex items-center self-start rounded-full border border-input bg-black px-[22px] py-2 text-sm font-medium tracking-tight text-white shadow-[4px_4px_8px_0px_rgba(0,0,0,0.05)] transition-all hover:opacity-80 tablet:text-sm"
          >
            For Healthcare Providers
          </Link>
          <Link
            href="https://ai-lookup.softly.ai/?utm_source=homepage&utm_medium=navigation&utm_campaign=ai-lookup"
            target="_blank"
            className="group inline-flex items-center self-start rounded-full border border-input bg-black px-[22px] py-2 text-sm font-medium tracking-tight text-white shadow-[4px_4px_8px_0px_rgba(0,0,0,0.05)] transition-all hover:opacity-80 tablet:text-sm"
          >
            For Finance Professionals
          </Link>
        </div>
      </div>
    </section>
  );
}
