import { Navigation } from "@/types";

const routes: Navigation[] = [
  { label: "AI 솔루션", url: "/solutions" },
  { label: "논문", url: "/publications" },
  // { label: "블로그", url: "https://blog.softly.ai", isExtrenal: true },
  {
    label: "회사",
    isExpanded: false,
    subNavItems: [
      { label: "회사소개", url: "/about" },
      { label: "커리어", url: "https://careers.softly.ai", isExtrenal: true },
      { label: "뉴스", url: "/press" },
    ],
  },
];

export default routes;
