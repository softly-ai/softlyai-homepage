import { Navigation } from "@/types";

const routes: Navigation[] = [
  { label: "AI 솔루션", url: "/solutions" },
  { label: "논문", url: "/publications" },
  { label: "블로그", url: "https://blog.softly.ai", isExtrenal: true },
  {
    label: "회사",
    isExpanded: false,
    subNavItems: [
      { label: "회사 소개", url: "/about" },
      { label: "채용", url: "https://careers.softly.ai", isExtrenal: true },
      { label: "회사 소식", url: "/press" },
    ],
  },
];

export default routes;
