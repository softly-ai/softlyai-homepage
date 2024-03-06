import { Feature } from "@/components/feature-card";

// eslint-disable-next-line import/no-anonymous-default-export
export default [
  {
    icon: "workflow",
    value: "Planning actions ",
    description:
      "단순 요약, 번역을 요청하는 질문 뿐만 아니라 복잡한 추론을 요구하는 질문에도 답변하기 위해 스스로 계획을 세우고 실행할 수 있습니다.",
  },
  {
    icon: "folderSearch",
    value: "Advanced search",
    description:
      "활용 도메인에서 ChatGPT보다 정확도가 1.5배 높은 답변을 생성하고, 주어진 질문에 대해 근거 정보를 잘 찾습니다.",
  },
  {
    icon: "doubleCheck",
    value: "Less Hallucination",
    description:
      "고객이 제공한 양질의 정보를 기반으로 정확한 답변을 생성합니다. 정확한 답변을 생성하기에 근거가 충분하지 않다면, ‘모른다’는 답변을 생성할 수 있습니다.",
  },
] as Feature[];
