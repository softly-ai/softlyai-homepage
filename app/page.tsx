import Image from "next/image";

import { FeatureCard } from "@/components/feature-card";
import { Product } from "@/components/product";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";

const logoNames = [
  "trost",
  "arooo",
  "coocon",
  "vetflux",
  "ncp",
  "schmidt",
  "stonebridge",
  "smilegate",
  "google",
  "maru",
];

export default function Home() {
  return (
    <>
      <section className="bg-black">
        <div className="container space-y-11 py-40 text-center desktop:space-y-14 desktop:py-[280px]">
          <div className="inline-flex rounded-full border border-zinc-800/50 bg-zinc-900/70 px-5 py-2.5 ">
            <p className="text-sm leading-[14px] text-zinc-300">
              1.5 better than <span className="text-yellow-300/90">OpenAI</span>{" "}
              !
            </p>
          </div>
          <div className="text-box flex flex-col gap-7 desktop:gap-8">
            <h2 className="text-5xl font-bold text-white desktop:text-7xl">
              We build <br />
              <span className="text-yellow-400">AI Junior Employees</span>
            </h2>
            <p className="text-base leading-6 text-zinc-200 desktop:text-xl desktop:leading-7">
              Start an information-intensive and engaging conversation <br />{" "}
              with your custom AI
            </p>
          </div>
          <div className="button-box flex flex-col items-center justify-center gap-3 tablet:flex-row">
            <Button className="group w-[240px] bg-zinc-800 font-medium text-zinc-200 hover:bg-zinc-800/80 desktop:text-lg">
              For Investors{" "}
              <Icons.arrowRight
                className="h-4 w-4 translate-x-2  text-zinc-400 transition-transform group-hover:translate-x-3 group-active:translate-x-2.5
"
              />
            </Button>
            <Button className="group w-[240px] bg-zinc-800 font-medium text-zinc-200 hover:bg-zinc-800/80 desktop:text-lg">
              For CRM Specialists{" "}
              <Icons.arrowRight className="h-4 w-4 translate-x-2  text-zinc-400 transition-transform group-hover:translate-x-3 group-active:translate-x-2.5" />
            </Button>
          </div>
        </div>
      </section>
      <section className="container space-y-12 py-[100px] desktop:space-y-20 desktop:py-[140px]">
        <header>
          <h2 className="text-center text-3xl font-semibold text-zinc-300 desktop:text-[40px]">
            Meet Our Products
          </h2>
        </header>
        <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2">
          <Product title="AI.LookUp" description="For Investors" comingSoon />
          <Product title="AI.Chat API" description="For CRM Specialists" />
        </div>
      </section>
      <section className="bg-black/50">
        <div className="container py-[60px]">
          <header>
            <h2 className="text-center text-lg font-semibold text-zinc-600">
              Trusted by
            </h2>
          </header>
          <div className="grid grid-cols-2 place-items-center gap-x-7 gap-y-6 pb-5 pt-10 tablet:grid-cols-4 desktop:mx-auto desktop:max-w-[800px] desktop:grid-cols-5">
            {logoNames.map((name) => (
              <Image
                src={`/logos/${name}.svg`}
                alt={name}
                width={112}
                height={42.56}
              />
            ))}
          </div>
        </div>
      </section>
      <section className="container space-y-12 py-[100px] desktop:space-y-20 desktop:py-[140px]">
        <header>
          <h2 className="text-center text-3xl font-semibold text-zinc-300 desktop:text-[40px]">
            Technical Features
          </h2>
        </header>
        <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
          <FeatureCard
            icon="fileCheckc2"
            value="Information Retrieval"
            description="주어진 질문에 대해 정확한 답변을 생성할 수 있게 만들어주는 근거 정보를 잘 찾습니다. 
투자 도메인, 세일즈 도메인에서의 정보 검색은 OpenAI knowledge retrieval 보다 1.5배 정확도가 높습니다."
          />
          <FeatureCard
            icon="listEnd"
            value="Action Planning"
            description="사용자의 어려운 질문에도 답변하기 위해 스스로 계획을 세우고 실행할 수 있습니다. 단순 요약, 번역을 요청하는 질문 뿐만 아니라 복잡한 추론을 요구하는 질문에 대해서도 정확한 답변을 생성합니다."
          />
          <FeatureCard
            className="tablet:col-span-2 desktop:col-span-1"
            icon="listEnd"
            value="Less Hallucination"
            description="사용자가 제공한 양질의 정보를 기반으로 답변하기 때문에 도메인, 고객사, 사용자별로 정확한 답변을 생성할 수 있습니다. 정확한 답변을 생성하기에 충분한 근거가 부족한 경우, 모른다는 답변을 생성할 수 있습니다."
          />
        </div>
      </section>
    </>
  );
}
