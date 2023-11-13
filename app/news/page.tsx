import news from "@/fixtures/news";

import { News } from "@/components/news";

export default function Page() {
  return (
    <>
      <section className="bg-black text-white ">
        <div className="container space-y-4 pb-[80px] pt-[120px] desktop:pb-[120px] desktop:pt-[160px]">
          <h2 className="text-[32px] font-semibold tracking-tight desktop:text-5xl">
            News
          </h2>
          <p className="text-sm leading-6 text-zinc-100 desktop:text-base">
            SoftlyAI의 최신 소식을 확인해보세요.
          </p>
        </div>
      </section>
      <section className="container grid grid-cols-1 gap-y-6 py-10 tablet:grid-cols-2 tablet:gap-x-20 desktop:grid-cols-3 desktop:gap-x-20 desktop:gap-y-12 desktop:py-20">
        {news.map((newsItem) => (
          <News key={newsItem.title} {...newsItem} />
        ))}
      </section>
    </>
  );
}
