import Link from "next/link";

import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";

interface AboutNewsProps {}

const news = [
  {
    title: "소프트리에이아이, 'AI 병원코디' 출시…환자 맞춤형 응대 서비스 제공",
    source: "머니투데이",
    publishedAt: "2024년 2월 27일",
    href: "https://news.mt.co.kr/mtview.php?no=2024022710183532148&type=1",
  },
  {
    title: "소프트리AI, 휴마트컴퍼니와 멘탈케어용 AI챗봇 개발 MOU 체결",
    source: "머니투데이",
    publishedAt: "2023년 7월 18일",
    href: "https://news.mt.co.kr/mtview.php?no=2023071808492546921&type=1",
  },
  {
    title: "[쫌아는기자들] 아시아 10인의 여성 창업자, 그들의 이야기",
    source: "조선일보",
    publishedAt: "2022년 12월 9일",
    href: "https://www.chosun.com/economy/smb-venture/2022/12/09/BYRKTQXLH5AOZMDD34TFWM5VMA/",
  },
  {
    title: "인공지능 스타트업 ‘소프트리에이아이’, KISO 신규 가입",
    source: "KISO 저널",
    publishedAt: "2022년 9월 27일",
    href: "https://journal.kiso.or.kr/?p=11827",
  },
  {
    title: "소프트리에이아이, Google Founders Academy 선정",
    source: "구글코리아 블로그",
    publishedAt: "2022년 9월 6일",
    href: "https://blog.google/intl/ko-kr/company-news/outreach-initiatives/2022_09_google-for-startups-founders-academy/",
  },
];

export function AboutNews(props: AboutNewsProps) {
  return (
    <Section>
      <div className="container">
        <h2 className="text-center text-headline4 font-extrabold tracking-[-1.5px] tablet:text-headline3">
          News
        </h2>
        <div className="mt-12 space-y-12 tablet:mx-auto tablet:mt-[72px] tablet:max-w-4xl tablet:px-8">
          <ul className="space-y-4 tablet:space-y-0">
            {news.map((newsItem) => (
              <li
                className="flex flex-col gap-1 py-1 tablet:flex-row tablet:gap-4"
                key={newsItem.title}
              >
                <Link
                  className="font-kr text-[15px] font-medium leading-[22px] hover:underline tablet:flex-1"
                  target="_blank"
                  href={newsItem.href}
                >
                  {newsItem.title}
                </Link>
                <div className="flex items-center gap-1.5 font-kr text-xs text-muted-foreground tablet:min-w-[100px]">
                  <p className="">{newsItem.source}</p>
                  <span className="font-sans">•</span>
                  <p className="">{newsItem.publishedAt}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex justify-center">
            <Button variant="link" asChild>
              <Link href="/news">
                뉴스 더보기
                <Icons.arrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
