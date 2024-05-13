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
      <Section className="bg-secondary-100/70 py-9">
        <div className="container">
          <h1 className="text-balance text-7 font-extrabold tablet:text-8">
            News
          </h1>
        </div>
      </Section>
      <Section className="py-7">
        <div className="container grid gap-5 tablet:grid-cols-3">
          {news.map((news, index) => (
            <Link key={news.title} target="_blank" href={news.href}>
              <div className="group flex flex-col rounded-xl bg-white shadow-4 transition-shadow hover:shadow-[0_0_20px_0_rgba(0,0,0,0.15)] ">
                <div className="relative aspect-square h-[240px] w-full overflow-hidden rounded-t-xl">
                  <Image
                    fill
                    className="!h-auto object-cover object-center transition-transform group-hover:scale-105"
                    src={news.imgSrc}
                    alt={news.title}
                  />
                </div>
                <div className="flex flex-col gap-4 p-4">
                  <h3 className="min-h-[56px] text-4 font-bold">
                    {news.title}
                  </h3>
                  <div className="flex h-[20px] items-center gap-1 text-1 text-muted-foreground">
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
