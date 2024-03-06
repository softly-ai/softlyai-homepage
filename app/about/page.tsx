import { Metadata } from "next";

import { AboutNews } from "@/components/about/news";
import { AboutPosts } from "@/components/about/posts";
import { AboutPublications } from "@/components/about/publications";

export const metadata: Metadata = {
  title: "About",
  description: "We help people focus on what matters the most.",
};

export default function Page() {
  return (
    <>
      <section className="pb-[80px] pt-[120px]">
        <div className="container">
          <h1 className="text-center text-headline1 font-extrabold tracking-[-1.5px] text-card-foreground">
            We help people focus on{" "}
            <span className="block">what matters the most</span>
          </h1>
          <p className="mt-8 text-center text-sm font-light text-secondary-foreground">
            In an age of information overload,
            <span className="block">
              SoftlyAI is your compass - guiding you toward the information that
              matters most.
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
