import { Metadata } from "next";
import Link from "next/link";

import { ctaConfigV2 } from "@/config/site";

import { AboutHero } from "@/components/about/hero";
import { News } from "@/components/about/news";
import { Publications } from "@/components/about/publications";
import { Values } from "@/components/about/values";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description: "We help people focus on what matters the most.",
};

export default function Page() {
  return (
    <section className="py-20 tablet:pb-20 tablet:pt-[140px]">
      <div className="container flex flex-col items-center">
        <div className="text-group">
          <h2 className="max-w-4xl text-balance text-center text-4xl font-extrabold leading-none tracking-[-1.5px] tablet:text-[60px]">
            We help people focus on what matters the most
          </h2>
          <p className="mt-8 text-balance text-center text-sm font-light text-foreground">
            In an age of information overload,
            <br />
            SoftlyAI is your compass - guiding you toward the information that
            matters most.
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
    </section>
  );
}
