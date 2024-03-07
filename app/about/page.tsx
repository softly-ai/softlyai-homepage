import { Metadata } from "next";

import { AboutNews } from "@/components/about/news";
import { AboutPosts } from "@/components/about/posts";
import { AboutPublications } from "@/components/about/publications";

export const metadata: Metadata = {
  title: "About",
  description: "We help people focus on what matters the most.",
  ㄷ,
};

export default function Page() {
  return (
    <>
      <section className="bg-[#f7f7f7] py-[120px]">
        <div className="container">
          <h1 className="text-center text-[44px] font-extrabold leading-[1] text-foreground">
            We help people focus on
            <span className="block">what matters the most</span>
          </h1>
          <p className="mt-6 text-center text-sm text-foreground">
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
    </>
  );
}
