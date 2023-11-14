/* eslint-disable tailwindcss/classnames-order */
"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import { TypeWriter } from "@/components/type-writer";
import { Icons } from "@/components/ui/icons";

interface ReserveMeetingWithCRMDemoProps {}

export function ReserveMeetingWithCRMDemo(
  props: ReserveMeetingWithCRMDemoProps,
) {
  // Button states
  const [showButton, setShowButton] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [buttonComplete, setButtonComplete] = useState(false);

  // Typewriter states
  const [firstComplete, setFirstComplete] = useState(false);
  const [secondComplete, setSecondComplete] = useState(false);
  const [thirdComplete, setThirdComplete] = useState(false);

  // Reference state
  const [showReference, setShowReference] = useState(false);

  const handleFirstComplete = () => {
    setFirstComplete(true);
    setTimeout(() => {
      setShowButton(true);
    }, 500);

    setTimeout(() => {
      setButtonLoading(true);
    }, 1200);

    setTimeout(() => {
      setButtonLoading(false);
      setButtonComplete(true);
    }, 3000);
  };

  const handleSecondComplete = () => {
    setTimeout(() => {
      setSecondComplete(true);
    }, 1000);
  };

  const handleThirdComplete = () => {
    setThirdComplete(true);

    setTimeout(() => {
      setShowReference(true);
    }, 1000);
  };

  return (
    <div className="pb-[100px] desktop:pb-[140px]">
      <header className="border-b border-zinc-700 pb-6">
        <h3 className="text-lg font-semibold text-zinc-300 desktop:text-[20px]">
          02. CRM 담당자와 미팅 일정 예약
        </h3>
      </header>
      <div className="flex flex-col gap-4 pt-6 tablet:flex-row tablet:items-start">
        <div className="flex flex-col gap-2.5 rounded-t-[20px] rounded-br-[20px] border border-zinc-800 bg-black p-6 tablet:basis-1/3">
          <p className="text-sm text-zinc-400">Query / 질문</p>
          <p className="text-sm leading-6 desktop:text-base">
            안녕하세요, AI Chat API 가격이 어떻게 되나요?
          </p>
        </div>
        <div className="rounded-t-[20px] rounded-bl-[20px] border border-zinc-800 bg-black p-6 tablet:basis-2/3">
          <p className="text-sm text-zinc-400">Answer / 답변</p>
          <TypeWriter
            text="챗봇의 수, 문서 수, 쿼리 수에 비례하여 산정됩니다. 자세한
        내용은 별도 문의 부탁드려요. 문의를 주시면, 제가 세일즈 팀에게
        전달하고 미팅을 잡아드릴게요. 가능하신 일정은 여기 있어요."
            className="mt-2.5 text-sm leading-6 desktop:text-base"
            onComplete={handleFirstComplete}
          />
          <div
            className={cn(
              "mt-2 inline-flex items-center gap-2 rounded border-[0.5px] border-zinc-600 bg-zinc-900 px-2.5 py-[5px] text-xs font-medium leading-5 text-white opacity-0 transition-opacity",
              buttonLoading && "opacity-50",
              firstComplete && showButton && !buttonLoading && "opacity-100",
            )}
          >
            일정 예약 바로가기
            {buttonLoading ? (
              <Icons.spinner className="h-4 w-4 animate-spin text-zinc-400" />
            ) : buttonComplete ? (
              <Icons.check className="h-4 w-4 text-zinc-400" />
            ) : (
              <Icons.arrowRight className="h-4 w-4 text-zinc-400" />
            )}
          </div>

          {showButton && !buttonLoading && buttonComplete && (
            <TypeWriter
              text="..."
              className="mt-2 text-sm leading-6 text-zinc-600"
              onComplete={handleSecondComplete}
              startOnScroll={false}
            />
          )}

          {secondComplete && (
            <TypeWriter
              text="네, 일정을 선택해주셔서 감사드려요! 다음 미팅때 뵙겠습니다!"
              className="mt-2 text-sm leading-6 desktop:text-base"
              onComplete={handleThirdComplete}
              startOnScroll={false}
            />
          )}

          <div
            className={cn(
              "mt-6 flex flex-col items-start gap-3 bg-zinc-900 p-3 text-xs font-medium leading-5 text-zinc-300 opacity-0 transition-opacity",
              thirdComplete && showReference && "opacity-100",
            )}
          >
            <div className="inline-flex items-center gap-1.5 rounded-[2px] bg-zinc-800 px-1.5 py-0.5">
              <Icons.file className="h-3 w-3" /> [SoftlyAI] AI.Chat API
              제품소개서.pdf
            </div>
            <div className="mt-3 w-full bg-use-case-crm bg-contain bg-center bg-no-repeat pt-[200px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
