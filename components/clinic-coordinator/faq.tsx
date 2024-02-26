import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQProps {}

const questionList = [
  {
    question: "사용자가 데이터를 업로드 해야하는 이유는 무엇인가요?",
    answer:
      "AI 병원코디네이터가 정확한 답변을 생성하려면 먼저 고객이 답변을 생성하고자 하는 기반 문서와 운영 정책 등의 비즈니스 맥락 정보를 이해해야 더욱 정확하고 의도에 어울리는 답변을 생성할 수 있습니다.",
  },
  {
    question: "사용자가 업로드한 데이터를 학습하나요?",
    answer:
      "아닙니다. SoftlyAI는 사용자가 업로드한 문서 및 운영 정책 자료가 고객사 소유임을 명확하게 인지하고 있으며, 해당 문서를 기반으로 내부 모델을 학습하지 않습니다.",
  },
  {
    question: "AI 병원코디네이터의 답변이 정말 정확한지 확인이 가능한가요?",
    answer:
      "네. 병원코디네이터의 답변은 업로드된 데이터에 문서에 기반해서 생성되고, 어떤 문서를 참고했는지도 제공합니다. 참조한 문서를 통해 답변의 정확성을 검증할 수 있을 뿐만 아니라, 해당 문서를 활용해 다양하게 서비스 맥락에 적용할 수 있습니다.",
  },
  {
    question: "제 3자가 AI 병원코디네이터의 데이터를 볼 수 있나요?",
    answer: "이거는 내용 추가 필요",
  },
  {
    question: "AI 병원코디네이터의 비용은 어떻게 산정되나요?",
    answer:
      "종합적인 API 사용량을 바탕으로 산정됩니다. 생성된 AI 병원코디네이터마다 별도로 사용량을 측정하며, AI 병원코디네이터 별로 업로드된 문서의 수와 질문에 응답한 횟수를 고려합니다. 업로드한 문서의 경우, 전체 문서 내용의 길이를 토큰 기반으로 환산하여 비용을 산정하고, 질문의 경우 요청 수에 비례하여 비용을 산정합니다. 답변 생성 시 OpenAI의 생성 모델을 사용하시는 경우, 입력하신 OpenAI API key를 기반으로 이용료가 별도로 청구됩니다. 더 구체적인 내용에 대해서 논의가 필요하시다면 채널톡 혹은 contact@softly.ai로 문의를 부탁드려요.",
  },
];

export function FAQ(props: FAQProps) {
  return (
    <section className="py-12 pb-[120px] tablet:pb-[140px] tablet:pt-[92px]">
      <div className="container flex flex-col items-center">
        <header>
          <h2 className="my-12 text-3xl font-bold tracking-tighter tablet:text-5xl">
            자주 묻는 질문
          </h2>
        </header>
        <div className="my-12 w-full max-w-4xl">
          <Accordion type="single" collapsible>
            {questionList.map((faq, index) => (
              <AccordionItem
                className="border-[#e7e5e4] "
                key={`faq_${index}`}
                value={`faq_${index}`}
              >
                <AccordionTrigger className="text-sm font-semibold tracking-tight text-card-foreground tablet:text-xl">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground tablet:text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
