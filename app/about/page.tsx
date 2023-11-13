import Link from "next/link";

import { PublicationOrNewsCard } from "@/components/publication-or-news-card";
import { Icons } from "@/components/ui/icons";
import { ValueCard } from "@/components/value-card";

export default function Page() {
  return (
    <>
      <section className="bg-black text-white ">
        <div className="container space-y-4 py-[180px] desktop:py-60 desktop:text-center">
          <h2 className="text-4xl font-semibold tracking-tight desktop:text-5xl">
            We help people focus on what matters the most
          </h2>
          <p className="text-sm leading-6 text-zinc-100 desktop:text-base">
            In an age of information overload, <br /> SoftlyAI is your compass -
            guiding you toward the information that matters most.
          </p>
        </div>
      </section>
      <section className="container space-y-12 py-[100px] desktop:space-y-20 desktop:py-[140px]">
        <header>
          <h2 className="text-center text-3xl font-semibold text-zinc-300 desktop:text-[40px]">
            Our Values
          </h2>
        </header>
        <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
          <ValueCard
            icon="growth"
            value="Growth"
            description="집약적으로 성장하고자 하는 욕구를 가진 사람들이 모여 있습니다. 빠른 실행을 통해 새로운 정보와 인사이트를 습득하고 성장합니다."
          />
          <ValueCard
            icon="helpful"
            value="Helpful"
            description="‘AI의 보편화’라는 사회 변화에서 인간에게 도움이 되는 방향으로, 인간과 AI가 시너지를 만들어낼 수 있는 접점을 고민합니다. 고민의 결과들을 사용자 중심의 제품들로 녹여냅니다."
          />
          <ValueCard
            className="tablet:col-span-2 desktop:col-span-1"
            icon="excellence"
            value="Excellence"
            description="실체가 있는 변화를 만들기 위해서는 차별적 전문성을 바탕으로 결과물을 만들어내고자 합니다.  SoftlyAI가 고성능 AI 모델을 자체적으로 개발하고 있는 이유입니다."
          />
        </div>
      </section>
      <section className="container space-y-12 py-[100px] desktop:space-y-20 desktop:py-[140px]">
        <header>
          <h2 className="text-center text-3xl font-semibold text-zinc-300 desktop:text-[40px]">
            Our Publications
          </h2>
        </header>
        <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-4">
          <PublicationOrNewsCard
            meta="ACL 2023"
            title="Towards standardizing Korean Grammatical Error Correction: Datasets and Annotation"
          />
          <PublicationOrNewsCard
            meta="ACL 2023 demo"
            title="XMD: An End-to-End Framework for Interactive Explanation-Based Debugging of NLP Models"
          />
          <PublicationOrNewsCard
            meta="EACL 2023"
            title="AutoTriggER: Named Entity Recognition with Auxiliary Trigger Extraction"
          />
          <Link className=" col-span-1 row-span-1" href="/publications">
            <div className="group flex  h-full min-h-[212px] items-center justify-center border border-zinc-800 bg-zinc-800/20 p-6 py-0 text-base font-medium desktop:p-9">
              SoftlyAI 논문 더보기{" "}
              <Icons.arrowRight className="h-6 w-6 translate-x-2 transition-transform group-hover:translate-x-3" />
            </div>
          </Link>
        </div>
      </section>
      <section className="container space-y-12 py-[100px] desktop:space-y-20 desktop:py-[140px]">
        <header>
          <h2 className="text-center text-3xl font-semibold text-zinc-300 desktop:text-[40px]">
            Our News
          </h2>
        </header>
        <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-4">
          <PublicationOrNewsCard
            meta="Jul 18, 2023"
            title="소프트리AI, 휴마트컴퍼니와 멘탈케어용 AI챗봇 개발 MOU 체결"
          />
          <PublicationOrNewsCard
            meta="Dec 9, 2022"
            title="[쫌아는기자들] 아시아 10인의 여성 창업자, 그들의 이야기"
          />
          <PublicationOrNewsCard
            meta="Sept 27, 2022"
            title="인공지능 스타트업 ‘소프트리에이아이’, KISO 신규 가입"
          />
          <Link href="/news">
            <div className="group flex min-h-[212px] items-center justify-center border border-zinc-800 bg-zinc-800/20 py-0 text-base font-medium desktop:p-9">
              SoftlyAI 뉴스 더보기{" "}
              <Icons.arrowRight className="h-6 w-6 translate-x-2 transition-transform group-hover:translate-x-3" />
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
