import { cn } from "@/lib/utils";

interface RevolutionizeProps {}

const fixture1 = [
  {
    title: "검증된 지식 기반의 개인별 맞춤형 상담 제공",
    description:
      "의료 전문가가 검수한 의학 지식과 이전 상담 기록, 서비스 운영 정책 등을 바탕으로 고객 맞춤형 의료 상담을 진행합니다.",
    imgSrc: "/images/clinic/rev-1.png",
  },
  {
    title: "고객 만족도 향상",
    description:
      "24/7 운영되며, 대기없는 양질의 맞춤형 의료 상담 서비스를 제공합니다.",
    imgSrc: "/images/clinic/rev-2.png",
  },
];

const fixture2 = [
  {
    title: "서비스 전환율 증가",
    description:
      "고객과의 상담 내용을 바탕으로 맞춤형 의료 전문가, 서비스 혹은 컨텐츠를 추천합니다.",
    imgSrc: "/images/clinic/rev-3.png",
  },
  {
    title: "상담 로그를 활용한 서비스 개선",
    description:
      "AI 병원코디네이터와의 상담 내용을 바탕으로 고객의 만족도를 높이기 위한 차별화된 서비스를 기획할 수 있습니다.",
    imgSrc: "/images/clinic/rev-4.png",
  },
];
export function Revolutionize(props: RevolutionizeProps) {
  return (
    <section className="bg-[rgba(250,250,250,0.98)] py-12 pb-[120px] tablet:pb-[140px] tablet:pt-[92px]">
      <div className="container flex flex-col items-center">
        <header>
          <h2 className="my-12 text-3xl font-bold tracking-tighter tablet:text-5xl">
            헬스케어 서비스의 경험을 혁신하세요
          </h2>
        </header>
        <div className="my-12 grid w-full grid-cols-11 gap-6">
          {fixture1.map((rev, index) => (
            <BentoCard
              className={cn(
                "col-span-full",
                index % 2 === 0 ? "tablet:col-span-6" : "tablet:col-span-5",
              )}
              key={rev.title}
              {...rev}
            />
          ))}
          {fixture2.map((rev, index) => (
            <BentoCard
              className={cn(
                "col-span-full",
                index % 2 === 0 ? "tablet:col-span-5" : "tablet:col-span-6",
              )}
              key={rev.title}
              {...rev}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  imgSrc: string;
}
function BentoCard({ title, description, imgSrc, className }: BentoCardProps) {
  return (
    <div
      className={cn(
        "relative flex max-h-[360px] w-full flex-col overflow-hidden rounded-xl border transition tablet:rounded-3xl",
        className,
      )}
    >
      <div aria-hidden="true" className="resources_stroke"></div>
      <div className="bg-card px-5 pt-4 tablet:px-9 tablet:pt-9">
        <div className="relative z-10 mb-8 flex max-w-md flex-col gap-2 tablet:max-w-lg">
          <h3 className="text-lg font-bold tracking-tight text-accent-foreground tablet:text-[28px]">
            {title}
          </h3>
          <p className="max-w-sm text-pretty break-keep text-xs text-muted-foreground tablet:text-sm">
            {description}
          </p>
        </div>
        {imgSrc && (
          <div className="relative aspect-square h-full w-full">
            <div
              className="absolute left-0 top-0 aspect-[inherit] h-full w-full"
              style={{
                background: `url(${imgSrc}) top center / contain no-repeat`,
              }}
            ></div>
          </div>
        )}
        <div className="absolute bottom-0 left-0 z-20 h-4 w-full bg-gradient-to-b from-[rgba(0,0,0,0)] to-[#fffffffb]" />
      </div>
    </div>
  );
}
