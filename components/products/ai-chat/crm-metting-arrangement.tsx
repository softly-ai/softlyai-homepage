"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import { SystemChatBubble } from "@/components/system-chat-bubble";
import { TypeWriter } from "@/components/type-writer";
import { Icons } from "@/components/ui/icons";
import { UserChatBubble } from "@/components/user-chat-bubble";

interface CRMMeetingArrangementProps {}

export function CRMMeetingArrangement(props: CRMMeetingArrangementProps) {
  // User chat states
  const [userFirstComplete, setUserFirstComplete] = useState(false);

  // System chat states
  const [systemFirstComplete, setSystemFirstComplete] = useState(false);
  const [showSecondSystemPrompt, setShowSecondSystemPrompt] = useState(false);

  // Button state
  const [buttonLoading, setButtonLoading] = useState(false);
  const [buttonSuccess, setButtonSuccess] = useState(false);

  // System chat states

  const [showReference, setShowReference] = useState(false);

  const onUserFirstComplete = () => {
    setTimeout(() => {
      setUserFirstComplete((prev) => !prev);
    }, 800);
  };

  const onSystemFirstComplete = () => {
    setTimeout(() => {
      // Complete system response
      // This renders reservation button
      setSystemFirstComplete((prev) => !prev);

      // start button loading
      setTimeout(() => {
        setButtonLoading(true);

        // complete button loading
        setTimeout(() => {
          setButtonLoading(false);
          setButtonSuccess(true);

          // Show second system prompt
          setTimeout(() => {
            setShowSecondSystemPrompt(true);
          }, 1200);
        }, 2500);
      }, 1200);
    }, 500);
  };

  const onSystemSecondComplete = () => {
    setTimeout(() => {
      setShowReference(true);
    }, 800);
  };

  // When user scrolls and this component is in view,
  return (
    <div className="min-h-[645px] space-y-4">
      <UserChatBubble>
        <TypeWriter
          text="안녕하세요, AI Chat API 가격이 어떻게 되나요?"
          onComplete={onUserFirstComplete}
        />
      </UserChatBubble>
      {userFirstComplete && (
        <SystemChatBubble>
          <TypeWriter
            role="SYSTEM"
            text="챗봇의 수, 문서 수, 쿼리 수에 비례하여 산정됩니다. 자세한
            내용은 별도 미팅을 통해 설명드리고 싶은데요! 아래 버튼을 눌러 가능하신 일정에 미팅 신청을 해주세요. "
            onComplete={onSystemFirstComplete}
          />
        </SystemChatBubble>
      )}
      <div className="mt-2.5 flex w-full justify-end">
        <div
          className={cn(
            "inline-flex items-center gap-2 rounded border-[0.5px] border-zinc-600 bg-zinc-900 px-2.5 py-[5px] text-xs font-medium leading-5 text-white opacity-0 transition-opacity",
            buttonLoading && "opacity-50",
            systemFirstComplete && !buttonLoading && "opacity-100",
          )}
        >
          일정 예약 바로가기
          {buttonLoading ? (
            <Icons.spinner className="h-4 w-4 animate-spin text-zinc-400" />
          ) : buttonSuccess ? (
            <Icons.check className="h-4 w-4 text-yellow-500" />
          ) : (
            <Icons.arrowRight className="h-4 w-4 text-zinc-400" />
          )}
        </div>
      </div>
      {showSecondSystemPrompt && (
        <SystemChatBubble>
          <TypeWriter
            role="SYSTEM"
            text="미팅 신청 주셔서 감사합니다. 선택하신 날짜로 미팅 예약을 접수할게요. 다음 미팅때 뵙겠습니다!"
            onComplete={onSystemSecondComplete}
          />
        </SystemChatBubble>
      )}
      <div className="mt-2.5 flex w-full justify-end">
        <div
          className={cn(
            "flex w-full flex-col items-start gap-3 bg-zinc-900 p-3 text-xs font-medium leading-5 text-zinc-300  opacity-0 transition-opacity tablet:max-w-[360px]",
            showReference && "opacity-100",
          )}
        >
          <div className="inline-flex items-center gap-1.5 rounded-[2px] bg-zinc-800 px-1.5 py-0.5">
            <Icons.file className="h-3 w-3" /> [SoftlyAI] AI Chat API
            제품소개서.pdf
          </div>
          <div className="mt-3 w-full bg-use-case-crm bg-contain bg-center bg-no-repeat pt-[200px]" />
        </div>
      </div>
    </div>
  );
}
