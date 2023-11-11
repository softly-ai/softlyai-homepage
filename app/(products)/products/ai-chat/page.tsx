import { FAQ } from "@/components/faq";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";

export default function Page() {
  return (
    <>
      <section className="bg-black">
        <div className="container flex flex-col gap-20 py-[140px] tablet:flex-row tablet:items-center tablet:gap-[60px]">
          <div className="space-y-7">
            <Badge className="bg-[#1f1f21]/70 px-5 py-2.5 text-sm font-normal text-zinc-300 hover:bg-[#1f1f21]/70">
              AI.Chat API
            </Badge>
            <h2 className="break-keep text-4xl font-semibold leading-snug desktop:text-[56px]">
              Build in-app <br />
              <span className="text-yellow-400">AI CRM Assistant</span>
            </h2>
            <p className="break-keep text-sm leading-6 text-zinc-100">
              잠재 고객 문의를 실시간으로 정확하게 대응하여 구매 고객으로
              전환하는 일, 이제 AI가 도와드려요
            </p>
            <Button className="font-semibold">도입 문의하기</Button>
          </div>
          <div className="basis-1/2">
            <div className="image h-full w-full bg-red-300 pt-[300px] tablet:pt-[417px]"></div>
          </div>
        </div>
      </section>
      <section>
        <div className="container pt-20 desktop:pt-[140px]">
          <h2 className="mb-12 text-center text-3xl font-semibold text-zinc-300 desktop:mb-20 desktop:text-[40px]">
            Use Case
          </h2>
          <div>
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
                  <p className="mt-2.5 text-sm leading-6 desktop:text-base">
                    네, 챗봇은 고객의 컨텐츠 마케팅을 위한 블로그 컨텐츠 및
                    다양한 문서의 내용을 참조해서 답변하기 때문에 내 제품의
                    가치를 잘 이해하고 그걸 기반으로 고객 문의에 답변할 수
                    있습니다.
                  </p>
                  <div className="mt-6 flex flex-col items-start gap-3 bg-zinc-900 p-3 text-xs font-medium leading-5 text-zinc-300">
                    <div className="inline-flex items-center gap-1.5 rounded-[2px] bg-zinc-800 px-1.5 py-0.5">
                      <Icons.link className="h-3 w-3" /> SoftlyAI 블로그
                    </div>
                    <p>
                      ...앞서 소개했던 Fine-tuning과 프롬프트 엔지니어링
                      방식으로는 이러한 요건들을 충족시키기 어렵습니다. LLM
                      단독으로는 질문에 답하기 위해 사전학습하지 않은 외부
                      지식에서 적절한 정보를 찾고 답변을 생성하는 데 어려움이
                      있기 때문인데요. 대량의 외부 지식에서 사용자의 질문에 대해
                      도움이 되는 정보를 찾는 역할을 수행하는 별도의 AI 모델이
                      있다면 이 문제가 해결됩니다. 이 모델을 Retriever 이라고
                      하고, 이 과정을 Retrieval 이라고 합니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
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
                  <p className="mt-2.5 text-sm leading-6 desktop:text-base">
                    챗봇의 수, 문서 수, 쿼리 수에 비례하여 산정됩니다. 자세한
                    내용은 별도 문의 부탁드려요. 문의를 주시면, 제가 세일즈
                    팀에게 전달하고 미팅을 잡아드릴게요. 가능하신 일정은 여기
                    있어요
                  </p>
                  <div className="mt-2 inline-flex items-center gap-2 rounded border-[0.5px] border-zinc-600 bg-zinc-900 px-2.5 py-[5px] text-xs font-medium leading-5 text-white">
                    일정 예약 바로가기
                    <Icons.arrowRight className="h-4 w-4 text-zinc-400" />
                  </div>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">...</p>
                  <p className="mt-2 text-sm leading-6 desktop:text-base">
                    네, 일정을 선택해주셔서 감사드려요! 다음 미팅때 뵙겠습니다!
                  </p>
                  <div className="mt-6 flex flex-col items-start gap-3 bg-zinc-900 p-3 text-xs font-medium leading-5 text-zinc-300">
                    <div className="inline-flex items-center gap-1.5 rounded-[2px] bg-zinc-800 px-1.5 py-0.5">
                      <Icons.file className="h-3 w-3" /> [SoftlyAI] AI.Chat API
                      제품소개서.pdf
                    </div>
                    <div className="mt-3 w-full bg-red-300 pt-[200px]"></div>
                  </div>
                </div>
              </div>
            </div>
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
                    안녕하세요, AI Chat API 가격이 어떻게 되나요?
                  </p>
                </div>
                <div className="rounded-t-[20px] rounded-bl-[20px] border border-zinc-800 bg-black p-6 tablet:basis-2/3">
                  <p className="text-sm text-zinc-400">Answer / 답변</p>
                  <p className="mt-2.5 text-sm leading-6 desktop:text-base">
                    API는 크게 챗봇, 대화, 문서, 메세지로 구성되어 있어요.
                    챗봇에 문서를 업로드하고 대화 세션을 생성한 다음 질문을
                    보내면 답변을 받을 수 있어요. 이 과정을 실제로 어떻게
                    작동하는지 보여드릴게요. 테스트 해보실 문서와 예시 질문을
                    주시겠어요?
                  </p>
                  <div className="mt-2 inline-flex items-center gap-2 rounded border-[0.5px] border-zinc-600 bg-zinc-900 px-2.5 py-[5px] text-xs font-medium leading-5 text-white">
                    문서 업로드
                    <Icons.import className="h-4 w-4 text-zinc-400" />
                  </div>
                  <div className="mt-2 flex w-full items-center justify-between gap-2 bg-[#1f1f21]/70 px-3 py-2 text-zinc-600">
                    <p className="flex-1 text-xs font-medium leading-5 text-zinc-600">
                      질문을 입력해주세요
                    </p>
                    <div className="rounded-[2px] bg-zinc-800 p-1">
                      <Icons.send className="h-3 w-3 text-zinc-500" />
                    </div>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">...</p>
                  <p className="mt-2.5 text-sm leading-6 desktop:text-base">
                    업로드가 완료되었어요. 예시 질문에 정확한 답변을 생성하기
                    위해 AI가 문서를 이해하고 검색 가능한 상태로 만들고 있어요.
                  </p>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">...</p>
                  <p className="mt-2.5 text-sm leading-6 desktop:text-base">
                    검색 가능한 상태가 되었어요. 이제 예시 질문을 날려볼게요.
                  </p>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">...</p>
                  <p className="mt-2.5 text-sm leading-6 desktop:text-base">
                    챗봇은 다음과 같은 답변을 생성했어요:
                  </p>
                  <div className="mt-2 flex flex-col gap-2 rounded bg-[#1f1f21]/70 p-3">
                    <div className="h-2.5 w-full rounded-[2px] bg-[#242424]" />
                    <div className="h-2.5 w-full rounded-[2px] bg-[#242424]" />
                    <div className="h-2.5 w-2/3 rounded-[2px] bg-[#242424]" />
                  </div>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">...</p>
                  <p className="mt-2.5 text-sm leading-6 desktop:text-base">
                    저희 제품이 어떻게 작동하는지 이해하는데 도움이 되셨나요? 더
                    도와드릴 수 있는 부분이 있을까요?
                  </p>
                  <div className="mt-6 flex flex-col items-start gap-3 bg-zinc-900 p-3 text-xs font-medium leading-5 text-zinc-300">
                    <div className="inline-flex items-center gap-1.5 rounded-[2px] bg-zinc-800 px-1.5 py-0.5">
                      <Icons.link className="h-3 w-3" /> SoftlyAI API Docs
                    </div>
                    <div className="mt-3 w-full bg-red-300 pt-[200px]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="container py-[100px] desktop:py-[140px]">
          <h2 className="mb-12 text-center text-3xl font-semibold text-zinc-300 desktop:mb-20 desktop:text-[40px]">
            FAQ
          </h2>
          <FAQ />
        </div>
      </section>
    </>
  );
}
