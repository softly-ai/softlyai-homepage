import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQProps {}

const questionList = [
  {
    question: "챗봇에 데이터를 얼마나 업로드 해야하나요?",
    answer:
      "챗봇이 담당할 답변의 범위를 고려하셔서, 해당 범위를 포괄하는 데이터를 업로드 해주시면 됩니다. 정확한 답변을 생성하기 위해서 양질의 정보를 업로드하는 것이 중요합니다. 챗봇이 참고하는 문서의 내용이 다양하고 정확할수록 챗봇의 답변 품질과 범위 또한 그와 비례하여 개선됩니다.",
  },
  {
    question: "챗봇에 업로드한 데이터를 제3자가 볼 수 있나요?",
    answer:
      "아니오. 업로드한 데이터는 어떤 경우에도 제3자와 공유되지 않습니다. SoftlyAI는 ISO 27001 국제표준 정보보호인증을 획득하였고, AWS 클라우드 보안 기술을 적용하여 사용자의 데이터를 안전하게 보호하고 있습니다.",
  },
  {
    question: "챗봇이 생성한 답변이 정확한지 검증이 가능한가요?",
    answer:
      "네. 챗봇의 답변은 업로드된 데이터에 문서에 기반해서 생성되고, 어떤 문서를 참고했는지도 제공합니다. 참조한 문서를 통해 답변의 정확성을 검증할 수 있을 뿐만 아니라, 해당 문서를 활용해 다양하게 서비스 맥락에 적용할 수 있습니다.",
  },
  {
    question: "챗봇의 답변은 안전한가요?",
    answer:
      "챗봇은 주어진 자료를 기반하여 답변을 생성하기 때문에, 환각(Hallucination) 및 유해한 답변을 생성할 가능성이 매우 낮습니다. 저희는 챗봇이 더 안전한 답변을 생성하도록 만들기 위해 최선의 노력을 하고 있으며, 만족스럽지 않은 답변을 생성한 경우 저희에게 알려주세요.",
  },
  {
    question: "챗봇의 비용은 어떻게 산정되나요?",
    answer:
      "종합적인 API 사용량을 바탕으로 산정됩니다. 생성된 챗봇마다 별도로 사용량을 측정하며, 챗봇 별로 업로드된 문서의 수와 질문에 응답한 횟수를 고려합니다. 업로드한 문서의 경우, 전체 문서 내용의 길이를 토큰 기반으로 환산하여 비용을 산정하고, 질문의 경우 요청 수에 비례하여 비용을 산정합니다. 답변 생성 시 OpenAI의 생성 모델을 사용하시는 경우, 입력하신 OpenAI API key를 기반으로 이용료가 별도로 청구됩니다. 더 구체적인 내용에 대해서 논의가 필요하시다면 채널톡 혹은 contact@softly.ai로 문의를 부탁드려요.",
  },
];

export function FAQ(props: FAQProps) {
  return (
    <Accordion type="single" collapsible>
      {questionList.map((faq, index) => (
        <AccordionItem
          className="border-[#323232] "
          key={`faq_${index}`}
          value={`faq_${index}`}
        >
          <AccordionTrigger className="text-sm text-zinc-200 desktop:text-base">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="text-xs font-medium leading-5 text-zinc-400 desktop:text-sm">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
