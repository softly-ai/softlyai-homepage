import Link from "next/link";

import { Section } from "@/components/section";
import { Icons } from "@/components/ui/icons";
import { TextLink } from "@/components/ui/link";

interface AboutNewsProps {}

const news = [
  {
    title: "소프트리에이아이, AI 마켓 리서치 서비스에 나스닥 종목 추가",
    source: "뉴스1",
    publishedAt: "2024년 5월 28일",
    href: "https://www.news1.kr/articles/5428988",
  },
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
        <h2 className="text-center text-7 font-extrabold tablet:text-8">
          News
        </h2>
        <div className="mt-7 space-y-6 tablet:mx-auto tablet:mt-[72px] tablet:max-w-4xl tablet:space-y-8 tablet:px-6">
          <ul className="space-y-4 tablet:space-y-0">
            {news.map((newsItem) => (
              <li
                className="flex flex-col gap-1 tablet:flex-row tablet:gap-4 tablet:py-1"
                key={newsItem.title}
              >
                <TextLink
                  variant="underline"
                  size="lg"
                  className="tablet:flex-1 tablet:truncate"
                  target="_blank"
                  href={newsItem.href}
                >
                  {newsItem.title}
                </TextLink>
                <div className="flex items-center gap-1 text-1 text-muted-foreground tablet:min-w-[100px]">
                  <p>{newsItem.source}</p>
                  <span>•</span>
                  <p>{newsItem.publishedAt}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex justify-center">
            <TextLink variant="underline" href="/news" className="font-medium">
              뉴스 더보기
              <Icons.arrowRight className="size-4 stroke-[1.2px]" />
            </TextLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
