"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import { TypeWriter } from "@/components/type-writer";
import { Icons } from "@/components/ui/icons";

interface ResponseWithReferenceDemoProps {}

export function ResponseWithReferenceDemo(
  props: ResponseWithReferenceDemoProps,
) {
  const [showReference, setShowReference] = useState(false);

  const handleFirstComplete = () => {
    setTimeout(() => {
      setShowReference(true);
    }, 500);
  };

  return (
    <div className="pb-[100px] desktop:pb-[140px]">
      <header className="border-b border-zinc-700 pb-6">
        <h3 className="text-lg font-semibold text-zinc-300 desktop:text-[20px]">
          01. 블로그와 FAQ를 참조한 답변
        </h3>
      </header>
      <div className="flex flex-col gap-4 pt-6 tablet:flex-row tablet:items-start">
        <div className="flex flex-col gap-2.5 rounded-t-[20px] rounded-br-[20px] border border-zinc-800 bg-black p-6 tablet:basis-1/3">
          <p className="text-sm text-zinc-400">Query / 질문</p>
          <p className="text-sm leading-6 desktop:text-base">
            AI 챗봇이 고객 문의에 대해 정확하게 답변을 만들 수 있나요?
          </p>
        </div>
        <div className="rounded-t-[20px] rounded-bl-[20px] border border-zinc-800 bg-black p-6 tablet:basis-2/3">
          <p className="text-sm text-zinc-400">Answer / 답변</p>
          <TypeWriter
            className="mt-2.5 text-sm leading-6 desktop:text-base"
            text="네, 챗봇은 고객의 컨텐츠 마케팅을 위한 블로그 컨텐츠 및 다양한
      문서의 내용을 참조해서 답변하기 때문에 내 제품의 가치를 잘
      이해하고 그걸 기반으로 고객 문의에 답변할 수 있습니다."
            onComplete={handleFirstComplete}
          />

          <div
            className={cn(
              "mt-6 flex flex-col items-start gap-3 bg-zinc-900 p-3 text-xs font-medium leading-5 text-zinc-300 opacity-0 transition-opacity",
              showReference && "opacity-100",
            )}
          >
            <div className="inline-flex items-center gap-1.5 rounded-[2px] bg-zinc-800 px-1.5 py-0.5">
              <Icons.link className="h-3 w-3" /> SoftlyAI 블로그
            </div>
            <p>
              ...앞서 소개했던 Fine-tuning과 프롬프트 엔지니어링 방식으로는
              이러한 요건들을 충족시키기 어렵습니다. LLM 단독으로는 질문에
              답하기 위해 사전학습하지 않은 외부 지식에서 적절한 정보를 찾고
              답변을 생성하는 데 어려움이 있기 때문인데요. 대량의 외부 지식에서
              사용자의 질문에 대해 도움이 되는 정보를 찾는 역할을 수행하는
              별도의 AI 모델이 있다면 이 문제가 해결됩니다. 이 모델을 Retriever
              이라고 하고, 이 과정을 Retrieval 이라고 합니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
