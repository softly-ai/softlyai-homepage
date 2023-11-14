import Link from "next/link";

import { FadeIn } from "@/components/animated/fade-in";
import { PublicationOrNewsCard } from "@/components/publication-or-news-card";
import { Icons } from "@/components/ui/icons";

interface NewsProps {}

export function News(props: NewsProps) {
  return (
    <FadeIn className="container space-y-12 py-[100px] desktop:space-y-20 desktop:py-[140px]">
      <header>
        <FadeIn>
          <h2 className="text-center text-3xl font-semibold text-zinc-300 desktop:text-[40px]">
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
            <div className="group flex min-h-[212px] items-center justify-center border border-zinc-800 bg-zinc-800/20 py-0 text-base font-medium desktop:p-9">
              SoftlyAI 뉴스 더보기{" "}
              <Icons.arrowRight className="h-6 w-6 translate-x-2 transition-transform group-hover:translate-x-3" />
            </div>
          </Link>
        </FadeIn>
      </div>
    </FadeIn>
  );
}
