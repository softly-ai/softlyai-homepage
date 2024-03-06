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
    imgSrc: "/images/post-1.svg",
  },
  {
    title: "LLM 챗봇은 우리 비즈니스 특성을 고려해서 답변해줄 수 있을까?",
    link: "https://blog.softly.ai/llm-based-on-our-business/",
    publishedAt: "2023년 6월 8일",
    imgSrc: "/images/post-2.svg",
  },
  {
    title: "데이터 5개만 있어도 우리 서비스에 AI 도입이 가능해진 이유",
    link: "https://blog.softly.ai/ai-adoption-with-minimum-dataset/",
    publishedAt: "2023년 6월 1일",
    imgSrc: "/images/post-3.svg",
  },
];
export function AboutPosts(props: AboutPostsProps) {
  return (
    <Section>
      <div className="container">
        <h2 className="text-center text-headline2 font-extrabold tracking-[-1.5px]">
          Posts
        </h2>
        <div className="mt-[72px] flex flex-col justify-center gap-12">
          <div className="grid grid-cols-3 gap-6">
            {posts.map((post, index) => (
              <Link key={post.title} target="_blank" href={post.link}>
                <div className="flex flex-col rounded-xl shadow-[0_0_4px_0_rgba(0,0,0,0.15)] transition-shadow hover:shadow-[0_0_20px_0_rgba(0,0,0,0.25)]">
                  <div className="relative h-[240px] w-full">
                    <div
                      className="absolute left-0 top-0 aspect-[inherit] h-full w-full"
                      style={{
                        background: `url(${post.imgSrc}) center center / cover no-repeat`,
                      }}
                    ></div>
                  </div>
                  <div className="flex flex-col gap-4 p-4">
                    <h3 className="min-h-[56px] font-kr text-lg font-bold tracking-[-0.6px]">
                      {post.title}
                    </h3>
                    <p className="font-kr text-xs text-muted-foreground">
                      {post.publishedAt}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="flex justify-center">
            <Button variant="link" asChild>
              <Link href="/news">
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
