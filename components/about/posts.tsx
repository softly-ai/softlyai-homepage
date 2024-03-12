import Image from "next/image";
import Link from "next/link";
import fixtures from "@/fixtures/publication";

import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";

interface AboutPostsProps {}

const posts = [
  {
    title: "ACL 2023 리뷰",
    link: "https://blog.softly.ai/acl-2023-review/",
    publishedAt: "2023년 7월 20일",
    imgSrc: "/images/post-1.png",
  },
  {
    title: "LLM 챗봇은 우리 비즈니스 특성을 고려해서 답변해줄 수 있을까?",
    link: "https://blog.softly.ai/llm-based-on-our-business/",
    publishedAt: "2023년 6월 8일",
    imgSrc: "/images/post-2.png",
  },
  {
    title: "데이터 5개만 있어도 우리 서비스에 AI 도입이 가능해진 이유",
    link: "https://blog.softly.ai/ai-adoption-with-minimum-dataset/",
    publishedAt: "2023년 6월 1일",
    imgSrc: "/images/post-3.png",
  },
];

export function AboutPosts(props: AboutPostsProps) {
  return (
    <Section>
      <div className="container">
        <h2 className="text-center text-headline4 font-extrabold tracking-[-1.5px] tablet:text-headline3">
          Posts
        </h2>
        <div className="mt-12 space-y-12 tablet:mx-auto tablet:mt-[72px]">
          <div className="grid grid-cols-1 gap-6 tablet:grid-cols-3">
            {posts.map((post, index) => (
              <Link key={post.title} target="_blank" href={post.link}>
                <div className="group flex flex-col rounded-xl shadow-[0_0_4px_0_rgba(0,0,0,0.15)] transition-shadow hover:shadow-[0_0_20px_0_rgba(0,0,0,0.15)] ">
                  <div className="relative aspect-square h-[240px] w-full overflow-hidden rounded-t-xl">
                    <Image
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="!h-auto transition-transform group-hover:scale-105"
                      src={post.imgSrc}
                      alt={post.title}
                    />
                  </div>
                  <div className="flex flex-col gap-4 p-4 font-kr">
                    <h3 className="min-h-14 font-kr text-lg font-bold tracking-[-0.6px]">
                      {post.title}
                    </h3>
                    <div className="flex h-5 items-center">
                      <p className="justify-center font-kr text-xs text-muted-foreground">
                        {post.publishedAt}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="flex justify-center">
            <Button className="gap-1" variant="link" asChild>
              <Link target="_blank" href="https://blog.softly.ai/">
                블로그 바로가기
                <Icons.externalLink className="h-3.5 w-3.5 text-foreground" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
