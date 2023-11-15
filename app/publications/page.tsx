import { Metadata } from "next";
import publications from "@/fixtures/publication";

import { FadeIn } from "@/components/animated/fade-in";
import { Publication } from "@/components/publication";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "SoftlyAI has cutting edge knowledge in NLP and has published numbers of publications in top tier venues.",
};

export default function Page() {
  return (
    <>
      <section className="bg-black text-white ">
        <FadeIn
          noVertical
          className="container space-y-4 pb-[80px] pt-[120px] desktop:pb-[120px] desktop:pt-[160px]"
        >
          <FadeIn noVertical delay={0.02}>
            <h2 className="text-[32px] font-semibold tracking-tight desktop:text-5xl">
              Publications
            </h2>
          </FadeIn>
          <FadeIn noVertical delay={0.04}>
            <p className="text-sm leading-6 text-zinc-100 desktop:text-base">
              SoftlyAI의 최신 연구들을 탐색해보세요.
            </p>
          </FadeIn>
        </FadeIn>
      </section>
      <section className="container flex flex-col gap-6 py-10 desktop:py-20">
        {publications.map((publication) => (
          <FadeIn key={publication.title.replace(/\s+/g, "-").toLowerCase()}>
            <Publication {...publication} />
          </FadeIn>
        ))}
      </section>
    </>
  );
}
