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
      "텍스트, 숫자를 포함한 비정형 데이터에 대해 ChatGPT보다 1.5배 정확한 답변을 생성합니다.",
  },
  {
    icon: "doubleCheck",
    value: "Less hallucination",
    description:
      "검증된 정보를 기반으로 답변을 생성합니다. 정확한 답변을 생성하기에 근거가 충분하지 않다면, ‘모른다’는 답변을 생성할 수 있습니다.",
  },
] as Feature[];
