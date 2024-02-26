import { Icons } from "@/components/ui/icons";

interface TrustfulProps {}

const fixtures = [
  {
    title: "안전한 데이터 관리",
    description:
      "AWS 보안 기술 적용, ISO 27001 인증 등을 통해 안전하게 고객사 데이터를 관리합니다.",
    icon: "shield",
  },
  {
    title: "전문적인 기술 지원",
    description:
      "원활한 API 사용을 위해 AI 전담 엔지니어를 배정하고, 관련 문의 대응 및 기술을 지원합니다.",
    icon: "award",
  },
] satisfies { icon: keyof typeof Icons; title: string; description: string }[];

export function Trustful(props: TrustfulProps) {
  return (
    <section className="bg-[rgba(250,250,250,0.98)] py-12 pb-[120px] tablet:pb-[140px] tablet:pt-[92px]">
      <div className="container flex flex-col items-center">
        <header>
          <h2 className="my-12 text-3xl font-bold tracking-tighter tablet:text-5xl">
            믿을 수 있는 데이터 보안과 안정적인 서비스
          </h2>
        </header>
        <div className="my-12 grid grid-cols-2 gap-6">
          {fixtures.map((f) => (
            <Feature key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface FeatureCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: keyof typeof Icons;
  title: string;
  description: string;
}

function Feature({ icon, title, description, className }: FeatureCardProps) {
  const Icon = Icons[icon];

  return (
    <div className="flex gap-7 rounded-[20px] border-2 bg-[#f7f7f7] p-9">
      <div className="hidden items-center justify-center self-start rounded-xl border-2 bg-white p-3.5 tablet:flex">
        <Icon className="h-6 w-6" />
      </div>
      <div className="space-y-2">
        <h2 className="text-[22px] font-semibold tracking-tight text-accent-foreground">
          {title}
        </h2>
        <p className="text-pretty text-sm text-accent-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}
