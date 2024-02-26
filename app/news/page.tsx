import { Metadata } from "next";
import news from "@/fixtures/news";

import { FadeIn } from "@/components/animated/fade-in";
import { News } from "@/components/news";

export const metadata: Metadata = {
  title: "News",
  description: "미디어 속 SoftlyAI는 어떻게 비추어지는지 확인하세요.",
};

export default function Page() {
  return (
    <>
      <section>
        <FadeIn
          noVertical
          className="container space-y-4 pb-[80px] pt-[120px] desktop:pb-[120px] desktop:pt-[160px]"
        >
          <FadeIn noVertical delay={0.02}>
            <h2 className="text-[32px] font-semibold tracking-tight desktop:text-5xl">
              News
            </h2>
          </FadeIn>
          <FadeIn noVertical delay={0.04}>
            <p className="text-sm leading-6 desktop:text-base">
              SoftlyAI의 최신 소식을 확인해보세요.
            </p>
          </FadeIn>
        </FadeIn>
      </section>
      <section className="border-t  py-10  desktop:py-20">
        <div className="container grid grid-cols-1 gap-y-6 tablet:grid-cols-2 tablet:gap-x-20 desktop:grid-cols-3 desktop:gap-x-20 desktop:gap-y-12">
          {news.map((newsItem, index) => (
            <FadeIn
              delay={(index + 1) * 0.05}
              key={newsItem.title.replace(/\s+/g, "-").toLowerCase()}
            >
              <News {...newsItem} />
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
