import { Feature } from "@/components/homepage/skills-and-competencies";

// eslint-disable-next-line import/no-anonymous-default-export
export default [
  {
    icon: "workflow",
    value: "Action Planning",
    descriptions: [
      "규칙 혹은 템플릿 기반의 챗봇과 달리 맥락을 이해하여 가장 적합한 대화를 진행합니다",
      "맥락과 관계없는 질문에도 유연하게 대응합니다",
      "답변을 하기 위해 필요한 정보를 사용자에게 역으로 요청할 수 있습니다",
    ],
  },
  {
    icon: "databaseBackup",
    value: "Memory Management",
    descriptions: [
      "이전 채팅 세션의 대화를 기억하여 사용자에게 개인화된 답변을 제공합니다",
      "채팅 세션의 대화가 길어지더라도 필요한 정보를 기억하고 대화합니다",
      "답변에 필요한 전문 지식을 유연하게 관리합니다",
    ],
  },
  {
    icon: "fileUp",
    value: "Knowledge Retrieval",
    descriptions: [
      "신뢰할 수 있는 자료를 참조하여 질문에 적절한 답변을 생성합니다",
      "최신 연구 및 보고서, 최근 뉴스 등의 정보를 포함하여 답변을 생성합니다",
      "정확한 답변을 생성하기에 근거가 충분하지 않다면 ‘모른다'는 답변을 생성할 수 있습니다",
    ],
  },
] as Feature[];
