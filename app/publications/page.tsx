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
      <section className="bg-[#f7f7f7]">
        <div className="container py-[88px]">
          <h2 className="text-headline2 font-extrabold tracking-[-1.5px]">
            Publications
          </h2>
        </div>
      </section>
      <Section>
        <div className="container space-y-12">
          {publications.map((publication) => (
            <FadeIn key={publication.title.replace(/\s+/g, "-").toLowerCase()}>
              <Publication {...publication} />
            </FadeIn>
          ))}
        </div>
      </Section>
    </>
  );
}
