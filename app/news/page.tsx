/* eslint-disable @next/next/no-img-element */
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import news from "@/fixtures/news";

import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "News",
  description: "미디어 속 SoftlyAI는 어떻게 비추어지는지 확인하세요.",
};

export default function Page() {
  return (
    <>
      <section className="bg-[#f7f7f7] py-20 tablet:py-[120px]">
        <div className="container">
          <h1 className="text-balance text-headline4 font-extrabold tracking-[-1.5px] tablet:text-[44px] tablet:leading-[48px]">
            News
          </h1>
        </div>
      </section>
      <Section>
        <div className="container grid gap-x-6 gap-y-12 tablet:grid-cols-3">
          {news.map((news, index) => (
            <Link key={news.title} target="_blank" href={news.href}>
              <div className="group flex flex-col rounded-xl shadow-[0_0_4px_0_rgba(0,0,0,0.15)] transition-shadow hover:shadow-[0_0_20px_0_rgba(0,0,0,0.15)] ">
                <div className="relative aspect-square h-[240px] w-full overflow-hidden rounded-t-xl">
                  <Image
                    fill
                    className="!h-auto transition-transform group-hover:scale-110"
                    src={news.imgSrc}
                    alt={news.title}
                  />
                </div>
                <div className="flex flex-col gap-4 p-4">
                  <h3 className="min-h-[56px] font-kr text-lg font-bold tracking-[-0.6px]">
                    {news.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <img src={news.sourceImg} alt={news.source} />
                    <p>•</p>
                    <p className="font-kr">{news.publishedAt}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
