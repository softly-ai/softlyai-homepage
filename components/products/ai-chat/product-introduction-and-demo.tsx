/* eslint-disable tailwindcss/classnames-order */
"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import { TypeWriter } from "@/components/type-writer";
import { Icons } from "@/components/ui/icons";

interface ProductionIntroductionAndDemoProps {}

export function ProductionIntroductionAndDemo(
  props: ProductionIntroductionAndDemoProps,
) {
  // Button states
  const [showButton, setShowButton] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [buttonComplete, setButtonComplete] = useState(false);

  // Input states
  const [showInput, setShowInput] = useState(false);
  const [inputFocus, setInputFocus] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [inputLoading, setInputLoading] = useState(false);
  const [inputComplete, setInputComplete] = useState(false);

  // Typewriter states
  const [firstComplete, setFirstComplete] = useState(false);
  const [secondComplete, setSecondComplete] = useState(false);
  const [thirdComplete, setThirdComplete] = useState(false);
  const [fourthComplete, setFourthCompete] = useState(false);
  const [fifthComplete, setFifthCompete] = useState(false);
  const [sixthComplete, setSixthCompete] = useState(false);
  const [seventhComplete, setSeventhCompete] = useState(false);
  const [eightComplete, setEightComplete] = useState(false);

  // Response state
  const [showResponse, setShowResponse] = useState(false);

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

    setTimeout(() => {
      setFirstComplete(true);
    }, 3500);
  };

  const handleSecondComplete = () => {
    setTimeout(() => {
      setSecondComplete(true);
    }, 1000);
  };

  const handleThirdComplete = () => {
    setTimeout(() => {
      setThirdComplete(true);
    }, 500);
  };

  const handleFourthComplete = () => {
    setTimeout(() => {
      setFourthCompete(true);
    }, 7000);

    setTimeout(() => {
      setShowInput(true);
    }, 500);

    setTimeout(() => {
      setInputFocus(true);
    }, 1000);

    setTimeout(() => {
      const question =
        "AI Chat API가 어떻게 동작하는지 잘 모르겠는데, 어떤식으로 사용가능한지 알려주세요.";

      let index = 0; // Initialize a counter to keep track of the current character index

      const interval = setInterval(() => {
        if (index < question.length) {
          const q = question[index];
          setInputValue((prev) => prev + q);
          index++; // Move to the next character
        } else {
          clearInterval(interval); // Stop the interval when the end of the string is reached
        }
      }, 50); // 200 milliseconds interval
    }, 1200);

    setTimeout(() => {
      setInputFocus(false);
    }, 4000);

    setTimeout(() => {
      setInputLoading(true);
    }, 4200);

    setTimeout(() => {
      setInputLoading(false);
    }, 5500);

    setTimeout(() => {
      setInputComplete(true);
    }, 5501);
  };

  const handleFifthComplete = () => {
    setTimeout(() => {
      setFifthCompete(true);
    }, 500);
  };

  const handleSixthComplete = () => {
    setTimeout(() => {
      setShowResponse(true);
    }, 800);

    setTimeout(() => {
      setSixthCompete(true);
    }, 2000);
  };

  const handleSeventhComplete = () => {
    setTimeout(() => {
      setSeventhCompete(true);
    }, 500);
  };

  const handleEightComplete = () => {
    setTimeout(() => {
      setShowReference(true);
      setEightComplete(true);
    }, 800);
  };

  return (
    <div className="pb-[100px] desktop:pb-[140px]">
      <header className="border-b border-zinc-700 pb-6">
        <h3 className="text-lg font-semibold text-zinc-300 desktop:text-[20px]">
          03. 제품 소개와 시연
        </h3>
      </header>
      <div className="flex flex-col gap-4 pt-6 tablet:flex-row tablet:items-start">
        <div className="flex flex-col gap-2.5 rounded-t-[20px] rounded-br-[20px] border border-zinc-800 bg-black p-6 tablet:basis-1/3">
          <p className="text-sm text-zinc-400">Query / 질문</p>
          <p className="text-sm leading-6 desktop:text-base">
            어떻게 작동하는지 잘 그려지지 않는데 혹시 보여주실 수 있나요?
          </p>
        </div>
        <div className="rounded-t-[20px] rounded-bl-[20px] border border-zinc-800 bg-black p-6 tablet:basis-2/3">
          <p className="text-sm text-zinc-400">Answer / 답변</p>
          <TypeWriter
            text="API는 크게 챗봇, 대화, 문서, 메세지로 구성되어 있어요. 챗봇에 문서를
            업로드하고 대화 세션을 생성한 다음 질문을 보내면 답변을 받을 수
            있어요. 이 과정을 실제로 어떻게 작동하는지 보여드릴게요. 테스트
            해보실 문서와 예시 질문을 주시겠어요?"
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
            문서 업로드
            {buttonLoading ? (
              <Icons.spinner className="h-4 w-4 animate-spin text-zinc-400" />
            ) : buttonComplete ? (
              <Icons.check className="h-4 w-4 text-zinc-400" />
            ) : (
              <Icons.import className="h-4 w-4 text-zinc-400" />
            )}
          </div>
          {firstComplete && buttonComplete && (
            <TypeWriter
              text="..."
              className="mt-2 text-sm leading-6 text-zinc-600"
              onComplete={handleSecondComplete}
              startOnScroll={false}
            />
          )}
          {secondComplete && (
            <TypeWriter
              text="업로드가 완료되었어요. 예시 질문에 정확한 답변을 생성하기 위해 AI가
            문서를 이해하고 검색 가능한 상태로 만들고 있어요."
              className="mt-2.5 text-sm leading-6 desktop:text-base"
              onComplete={handleThirdComplete}
              startOnScroll={false}
            />
          )}
          {thirdComplete && (
            <TypeWriter
              text="검색 가능한 상태가 되었어요. 검색하고 싶은 질문을 입력해주세요."
              className="mt-2.5 text-sm leading-6 desktop:text-base"
              onComplete={handleFourthComplete}
              startOnScroll={false}
            />
          )}
          <div
            className={cn(
              "mt-2 flex w-full items-center justify-between gap-2 bg-[#1f1f21]/70 px-3 py-2 text-zinc-600 opacity-0 transition-all",
              showInput && "opacity-100",
              inputFocus && "ring-1 ring-yellow-300/50",
            )}
          >
            <p
              className={cn(
                "flex-1 text-xs font-medium leading-5 text-zinc-600",
                inputValue.length && "text-zinc-300",
              )}
            >
              {inputValue ? inputValue : "질문을 입력해주세요"}
            </p>
            <div className="rounded-[2px] bg-zinc-800 p-1">
              {inputLoading ? (
                <Icons.spinner className="h-3 w-3 animate-spin text-zinc-500" />
              ) : inputComplete ? (
                <Icons.check className="h-3 w-3 text-zinc-500" />
              ) : (
                <Icons.send className="h-3 w-3 text-zinc-500" />
              )}
            </div>
          </div>
          {inputComplete && (
            <TypeWriter
              text="..."
              className="mt-2 text-sm leading-6 text-zinc-600"
              onComplete={handleFifthComplete}
              startOnScroll={false}
            />
          )}

          {fifthComplete && (
            <TypeWriter
              text="챗봇이 업로드 된 정보를 활용해 다음과 같은 답변을 생성했어요:"
              className="mt-2.5 text-sm leading-6 desktop:text-base"
              onComplete={handleSixthComplete}
              startOnScroll={false}
            />
          )}

          <div
            className={cn(
              "mt-2 flex flex-col gap-2 rounded bg-[#1f1f21]/70 p-3 opacity-0 transition-opacity",
              showResponse && "opacity-100",
            )}
          >
            <div className="h-2.5 w-full rounded-[2px] bg-[#242424]" />
            <div className="h-2.5 w-full rounded-[2px] bg-[#242424]" />
            <div className="h-2.5 w-2/3 rounded-[2px] bg-[#242424]" />
          </div>
          {sixthComplete && (
            <TypeWriter
              text="..."
              className="mt-2 text-sm leading-6 text-zinc-600"
              onComplete={handleSeventhComplete}
              startOnScroll={false}
            />
          )}
          {seventhComplete && (
            <TypeWriter
              text="저희 제품이 어떻게 작동하는지 이해하는데 도움이 되셨나요? 더
            도와드릴 수 있는 부분이 있다면 알려주세요!"
              className="mt-2.5 text-sm leading-6 desktop:text-base"
              onComplete={handleEightComplete}
              startOnScroll={false}
            />
          )}

          <div
            className={cn(
              "mt-6 flex flex-col items-start gap-3 bg-zinc-900 p-3 text-xs font-medium leading-5 text-zinc-300 opacity-0 transition-opacity",
              eightComplete && showReference && "opacity-100",
            )}
          >
            <div className="inline-flex items-center gap-1.5 rounded-[2px] bg-zinc-800 px-1.5 py-0.5">
              <Icons.link className="h-3 w-3" /> SoftlyAI API Docs
            </div>
            <div className="mt-3 w-full bg-use-case-demo bg-contain bg-center bg-no-repeat pt-[200px]"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
