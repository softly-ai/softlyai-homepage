"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import { SystemChatBubble } from "@/components/system-chat-bubble";
import { TypeWriter } from "@/components/type-writer";
import { Icons } from "@/components/ui/icons";
import { UserChatBubble } from "@/components/user-chat-bubble";

interface ProductDemoProps {}

export function ProductDemo(props: ProductDemoProps) {
  // User chat states
  const [userFirstComplete, setUserFirstComplete] = useState(false);

  // System chat states
  const [systemFirstComplete, setSystemFirstComplete] = useState(false);
  const [showSecondSystemPrompt, setShowSecondSystemPrompt] = useState(false);
  const [showThirdSystemPrompt, setShowThirdSystemPrompt] = useState(false);
  const [showFourthSystemPrompt, setShowFourthSystemPrompt] = useState(false);
  const [showFifthSystemPrompt, setShowFifthSystemPrompt] = useState(false);

  // Button state
  const [buttonLoading, setButtonLoading] = useState(false);
  const [buttonSuccess, setButtonSuccess] = useState(false);

  // Input states
  const [showInput, setShowInput] = useState(false);
  const [inputFocus, setInputFocus] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [inputLoading, setInputLoading] = useState(false);
  const [inputComplete, setInputComplete] = useState(false);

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
      setShowThirdSystemPrompt(true);
    }, 2200);
  };

  const onSystemThirdComplete = () => {
    // 인풋창 보여주고
    setTimeout(() => {
      setShowInput(true);

      // 사용자 active 및 질문 입력
      setTimeout(() => {
        setInputFocus(true);

        setTimeout(() => {
          const question = "AI Chat API에서 사용가능한 모델을 알려줘.";

          let index = 0; // Initialize a counter to keep track of the current character index

          const interval = setInterval(() => {
            if (index < question.length) {
              const q = question[index];
              setInputValue((prev) => prev + q);
              index++; // Move to the next character
            } else {
              clearInterval(interval); // Stop the interval when the end of the string is reached
            }
          }, 50); // 50 milliseconds interval

          // 질문 발송
          setTimeout(() => {
            setInputFocus(false);

            setTimeout(() => {
              setInputLoading(true);

              // 질문 완료
              setTimeout(() => {
                setInputComplete(true);
                setInputLoading(false);

                // 네번째 시스템 프롬프트 보여주기
                setTimeout(() => {
                  setShowFourthSystemPrompt(true);
                }, 800);
              }, 2200);
            }, 200);
          }, 2200);
        }, 300);
      }, 1400);
    }, 800);
  };

  const onSystemFourthComplete = () => {
    setTimeout(() => {
      setShowFifthSystemPrompt(true);
    }, 800);
  };

  const onSystemFifthComplete = () => {
    setTimeout(() => {
      setShowReference(true);
    }, 300);
  };
  // When user scrolls and this component is in view,
  return (
    <>
      <UserChatBubble>
        <TypeWriter
          text="안녕하세요, AI Chat API를 어떻게 사용해야할지 잘 모르겠는데, 혹시 이해하기 쉽게 설명해주실 수 있으실까요?"
          onComplete={onUserFirstComplete}
        />
      </UserChatBubble>
      {userFirstComplete && (
        <SystemChatBubble>
          <TypeWriter
            text="네, AI Chat API는 크게 챗봇, 대화, 문서, 메세지로 구성되어 있어요. 챗봇이 답변을 생성할 때 참고할 문서를 업로드하신 후 채팅 세션을 만들어서 대화를 시작하실 수 있어요. 조금 더 명확한 설명을 위해 실제로 어떻게 작동하는지 보여드릴게요. 사용하실 문서를 업로드 해주시겠어요?"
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
          문서 업로드
          {buttonLoading ? (
            <Icons.spinner className="h-4 w-4 animate-spin text-zinc-400" />
          ) : buttonSuccess ? (
            <Icons.check className="h-4 w-4 text-yellow-500" />
          ) : (
            <Icons.import className="h-4 w-4 text-zinc-400" />
          )}
        </div>
      </div>
      {showSecondSystemPrompt && (
        <SystemChatBubble>
          <TypeWriter
            text="문서가 성공적으로 업로드 되었어요! 이제 챗봇이 문서에서 정보를 잘 탐색하기 위해 정보를 처리하고 있어요. 잠시만 기다려주세요."
            onComplete={onSystemSecondComplete}
          />
        </SystemChatBubble>
      )}
      {showThirdSystemPrompt && (
        <SystemChatBubble>
          <TypeWriter
            text="데이터 처리가 완료되었습니다! 문서에서 검색하고 싶은 정보에 대해 질문을 입력해주세요."
            onComplete={onSystemThirdComplete}
          />
        </SystemChatBubble>
      )}
      <div className="mt-2.5 flex w-full justify-end">
        <div
          className={cn(
            "mt-2 flex w-full items-center justify-between gap-2 bg-[#1f1f21]/70 px-3 py-2 text-zinc-600 opacity-0 transition-all",
            showInput && "opacity-100",
            inputLoading && "opacity-50",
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
              <Icons.check className="h-3 w-3 text-yellow-500" />
            ) : (
              <Icons.send className="h-3 w-3 text-zinc-500" />
            )}
          </div>
        </div>
      </div>
      {showFourthSystemPrompt && (
        <SystemChatBubble>
          <TypeWriter
            text="챗봇의 응답 결과입니다: 현재 AI Chat API의 챗봇은 OpenAI 에서 API로 제공하는 모델을 모두 제공합니다. 단, 챗봇 답변 생성 시 입력하는 OpenAI API key가 사용 가능한 OpenAI 모델에 따라서 선택의 폭의 차이가 있을 수 있습니다. 기본값은 gpt-3.5-turbo-16k-0613 이며, 더 좋은 응답을 위해 gpt-4-0613 모델이나 gpt-4-1106-preview 모델 중에서 선택하시길 바랍니다."
            onComplete={onSystemFourthComplete}
          />
        </SystemChatBubble>
      )}

      {showFifthSystemPrompt && (
        <SystemChatBubble>
          <TypeWriter
            text="저희 제품이 어떻게 작동하는지 이해하는데 도움이 되셨나요? 더
            도와드릴 수 있는 부분이 있다면 알려주세요!"
            onComplete={onSystemFifthComplete}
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
            <Icons.link className="h-3 w-3" /> SoftlyAI API Docs
          </div>
          <div className="mt-3 w-full bg-use-case-demo bg-contain bg-center bg-no-repeat pt-[200px]"></div>
        </div>
      </div>
    </>
  );
}
