import { Metadata } from "next";
import Link from "next/link";

import { ctaConfigV2 } from "@/config/site";

import { AboutNews } from "@/components/about/news";
import { AboutPosts } from "@/components/about/posts";
import { AboutPublications } from "@/components/about/publications";
import { CTA } from "@/components/cta";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description: "We help people focus on what matters the most.",
};

export default function Page() {
  return (
    <>
      <Section className="bg-secondary-100/70 py-11 tablet:py-13">
        <div className="container space-y-4 tablet:space-y-5">
          <h1 className="text-balance text-center text-[30px] font-extrabold leading-6 tracking-[-0.4px] tablet:text-[36px] tablet:leading-7">
            We help people focus on what matters the most{" "}
            <span className="inline tablet:block">
              - making better decisions faster
            </span>
          </h1>
          <p className="text-center text-2">
            AI is not just a tool, but a partner in progress.{" "}
            <span className="block">
              We aim to redefine productivity, focusing not on doing more, but
              on achieving what truly matters.
            </span>
          </p>
        </div>
      </Section>
      <AboutNews />
      <AboutPublications />
      <AboutPosts />
      <CTA
        mainText={
          <h2 className="text-7 font-extrabold text-secondary-foreground">
            We are always looking for people{" "}
            <span className="block">to join our team</span>
          </h2>
        }
        button={
          <Button
            className="place-self-start font-semibold tablet:place-self-auto"
            asChild
          >
            <Link href={ctaConfigV2.career.href} target="_blank">
              {ctaConfigV2.career.buttonText}
            </Link>
          </Button>
        }
      />
    </>
  );
}
