import { Metadata } from "next";
import Link from "next/link";

import { ctaConfigV2 } from "@/config/site";

import { AboutNews } from "@/components/about/news";
import { AboutPosts } from "@/components/about/posts";
import { AboutPublications } from "@/components/about/publications";
import { CTA } from "@/components/cta";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description: "We help people focus on what matters the most.",
};

export default function Page() {
  return (
    <>
      <section className="bg-[#f7f7f7] py-20 tablet:py-[120px]">
        <div className="container">
          <h1 className="text-balance text-center text-headline4 font-extrabold tracking-[-1.5px] tablet:text-[44px] tablet:leading-[48px]">
            We help people focus on{" "}
            <span className="inline tablet:block">what matters the most</span>
          </h1>
          <p className="mt-5 text-center  text-sm tablet:mt-6 ">
            AI is not just a tool, but a partner in progress.{" "}
            <span className="block">
              We aim to redefine productivity, focusing not on doing more, but
              on achieving what truly matters.
            </span>
          </p>
        </div>
      </section>
      <AboutNews />
      <AboutPublications />
      <AboutPosts />
      <CTA
        mainText={
          <h2 className="text-headline5 font-extrabold tracking-[-1.5px] text-[#f1f1f1]">
            We are always looking for people{" "}
            <span className="block">to join our team</span>
          </h2>
        }
        button={
          <Button
            size="sm"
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
