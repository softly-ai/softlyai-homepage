import { Metadata } from "next";
import publications from "@/fixtures/publication";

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
      <section className="bg-secondary-100/70 py-9 tablet:py-12">
        <div className="container">
          <h1 className="text-balance text-7 font-extrabold tablet:text-8">
            Publications
          </h1>
        </div>
      </section>
      <Section className="py-7">
        <div className="container divide-y">
          {publications.map((publication) => (
            <div
              className="pb-5 [&:not(:first-child)]:pt-5"
              key={publication.title.replace(/\s+/g, "-").toLowerCase()}
            >
              <Publication {...publication} />
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
