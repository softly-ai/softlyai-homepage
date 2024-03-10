import { Metadata } from "next";
import publications from "@/fixtures/publication";

import { FadeIn } from "@/components/animated/fade-in";
import { Publication } from "@/components/publication";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "SoftlyAI has cutting edge knowledge in NLP and has published numbers of publications in top tier venues.",
};

export default function Page() {
  return (
    <>
      <section className="bg-[#f7f7f7] py-14 tablet:py-[88px]">
        <div className="container">
          <h1 className="text-balance text-headline4 font-extrabold tracking-[-1.5px] tablet:text-headline3">
            Publications
          </h1>
        </div>
      </section>
      <Section>
        <div className="container divide-y">
          {publications.map((publication) => (
            <FadeIn
              className="pb-6 [&:not(:first-child)]:pt-6"
              key={publication.title.replace(/\s+/g, "-").toLowerCase()}
            >
              <Publication {...publication} />
            </FadeIn>
          ))}
        </div>
      </Section>
    </>
  );
}
