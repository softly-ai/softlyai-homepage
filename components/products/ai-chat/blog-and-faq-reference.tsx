"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import { SystemChatBubble } from "@/components/system-chat-bubble";
import { TypeWriter } from "@/components/type-writer";
import { Icons } from "@/components/ui/icons";
import { UserChatBubble } from "@/components/user-chat-bubble";

interface BlogAndFAQReferenceProps {}

export function BlogAndFAQReference(props: BlogAndFAQReferenceProps) {
  const [userFirstComplete, setUserFirstComplete] = useState(false);
  const [showReference, setShowReference] = useState(false);

  const onUserFirstComplete = () => {
    setTimeout(() => {
      setUserFirstComplete((prev) => !prev);
    }, 800);
  };

  const onSystemFirstComplete = () => {
    setTimeout(() => {
      setShowReference((prev) => !prev);
    }, 500);
  };

  // When user scrolls and this component is in view,
  return (
    <div className="min-h-[420px] space-y-4">
      <UserChatBubble>
        <TypeWriter
          text="AI 챗봇이 고객 문의에 대해 정확하게 답변을 만들 수 있나요?"
          onComplete={onUserFirstComplete}
        />
      </UserChatBubble>
      {userFirstComplete && (
        <SystemChatBubble>
          <TypeWriter
            role="SYSTEM"
            text="네, 챗봇은 고객의 컨텐츠 마케팅을 위한 블로그 컨텐츠 및 다양한
            문서의 내용을 참조해서 답변하기 때문에 내 제품의 가치를 잘 이해하고
            그걸 기반으로 고객 문의에 답변할 수 있습니다."
            onComplete={onSystemFirstComplete}
          />
        </SystemChatBubble>
      )}
      <div className="mt-2.5 flex justify-end">
        <div
          className={cn(
            "flex w-full flex-col items-start gap-3 bg-zinc-900 p-3 text-xs font-medium leading-5 text-zinc-300  opacity-0 transition-opacity tablet:max-w-[360px]",
            showReference && "opacity-100",
          )}
        >
          <div className="inline-flex items-center gap-1.5 rounded-[2px] bg-zinc-800 px-1.5 py-0.5">
            <Icons.link className="h-3 w-3" /> SoftlyAI 블로그
          </div>
          <p>
            ...앞서 소개했던 Fine-tuning과 프롬프트 엔지니어링 방식으로는 이러한
            요건들을 충족시키기 어렵습니다. LLM 단독으로는 질문에 답하기 위해
            사전학습하지 않은 외부 지식에서 적절한 정보를 찾고 답변을 생성하는
            데 어려움이 있기 때문인데요. 대량의 외부 지식에서 사용자의 질문에
            대해 도움이 되는 정보를 찾는 역할을 수행하는 별도의 AI 모델이 있다면
            이 문제가 해결됩니다. 이 모델을 Retriever 이라고 하고, 이 과정을
            Retrieval 이라고 합니다.
          </p>
        </div>
      </div>
    </div>
  );
}
