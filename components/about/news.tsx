import Link from "next/link";

import { FadeIn } from "@/components/animated/fade-in";
import { PublicationOrNewsCard } from "@/components/publication-or-news-card";
import { Icons } from "@/components/ui/icons";

interface NewsProps {}

export function News(props: NewsProps) {
  return (
    <FadeIn className="bg-[#fafafa] py-12 pb-[120px] tablet:pb-[140px] tablet:pt-[92px]">
      <div className="container">
        <header>
          <FadeIn>
            <h2 className="my-12 text-center text-3xl font-bold tracking-tighter tablet:text-5xl">
              Our News
            </h2>
          </FadeIn>
        </header>
        <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-4">
          <FadeIn delay={0.05}>
            <PublicationOrNewsCard
              meta="Jul 18, 2023"
              title="소프트리AI, 휴마트컴퍼니와 멘탈케어용 AI챗봇 개발 MOU 체결"
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <PublicationOrNewsCard
              meta="Dec 9, 2022"
              title="[쫌아는기자들] 아시아 10인의 여성 창업자, 그들의 이야기"
            />
          </FadeIn>
          <FadeIn delay={0.15}>
            <PublicationOrNewsCard
              meta="Sept 27, 2022"
              title="인공지능 스타트업 ‘소프트리에이아이’, KISO 신규 가입"
            />
          </FadeIn>
          <FadeIn delay={0.2} className="col-span-1 row-span-1">
            <Link className="h-full w-full" href="/news">
              <div className="group flex h-full min-h-[212px] items-center justify-center bg-[#e7e5e47f] p-6 py-0 text-base font-medium text-card-foreground desktop:p-9">
                SoftlyAI 뉴스 더보기{" "}
                <Icons.arrowRight className="h-6 w-6 translate-x-2 text-card-foreground transition-transform group-hover:translate-x-3" />
              </div>
            </Link>
          </FadeIn>
        </div>
      </div>
    </FadeIn>
  );
}
