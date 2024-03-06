import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Section } from "../section";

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
      "네, 그렇습니다. AI Clinic Coordinator 의 답변은 사용자의 데이터와 문서에 근거하여 생성되며, 답변의 근거가 어떤 문서에 기반했는지 제공합니다.",
  },
  {
    question: "제 3자가 AI 병원코디네이터의 데이터를 볼 수 있나요?",
    answer:
      "아닙니다. AI Clinic Coordinator에 사용자가 업로드된 문서는 어떤 경우에도 다른 사용자와 공유되지 않습니다.",
  },
  {
    question: "AI 병원코디네이터의 비용은 어떻게 산정되나요?",
    answer:
      "라이센스를 기반으로 산정됩니다. 라이센스 비용에 영향을 미치는 요소는 챗봇, 문서량, 쿼리 수 입니다. 생성된 챗봇의 개수에 비례하여 가격이 책정되며, 업로드한 문서량의 경우 전체 문서 내용의 길이에 비례하고, 쿼리 수의 경우 AI가 답변을 생성한 횟수에 비례합니다. 구체적인 가격은 도입 문의를 통해 협의하실 수 있습니다.",
  },
];

export function FAQ(props: FAQProps) {
  return (
    <Section>
      <div className="container flex flex-col items-center">
        <header>
          {/* TODO: update tracking for headline if design is updated */}
          <h2 className="font-kr text-[30px] font-extrabold leading-[30px] tracking-[-1.6px] text-foreground">
            자주 묻는 질문
          </h2>
        </header>
        <div className="mx-auto mt-[72px] w-full max-w-[752px]">
          <Accordion type="single" collapsible>
            {questionList.map((faq, index) => (
              <AccordionItem
                className="border-[#e7e5e4] "
                key={`faq_${index}`}
                value={`faq_${index}`}
              >
                <AccordionTrigger className="py-5 font-kr text-lg font-bold tracking-[-0.6px] text-card-foreground">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-pretty font-kr text-sm tracking-[-0.05px] text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </Section>
    // <section className="py-12 pb-[120px] tablet:pb-[140px] tablet:pt-[92px]">
    //   <div className="container flex flex-col items-center">
    //     <header>
    //       <h2 className="my-12 text-3xl font-bold tracking-tighter tablet:text-5xl">
    //         자주 묻는 질문
    //       </h2>
    //     </header>
    //     <div className="my-12 w-full max-w-4xl">
    //       <Accordion type="single" collapsible>
    //         {questionList.map((faq, index) => (
    //           <AccordionItem
    //             className="border-[#e7e5e4] "
    //             key={`faq_${index}`}
    //             value={`faq_${index}`}
    //           >
    //             <AccordionTrigger className="text-sm font-semibold tracking-tight text-card-foreground tablet:text-xl">
    //               {faq.question}
    //             </AccordionTrigger>
    //             <AccordionContent className="text-sm text-muted-foreground tablet:text-base">
    //               {faq.answer}
    //             </AccordionContent>
    //           </AccordionItem>
    //         ))}
    //       </Accordion>
    //     </div>
    //   </div>
    // </section>
  );
}
