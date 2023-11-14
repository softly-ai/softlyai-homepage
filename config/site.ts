import { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  mainNav: [
    {
      title: "Product",
      items: [
        {
          title: "AI.LookUp",
          description: "Done with ctrl+F. Just Ask.",
          comingSoon: true,
          href: "",
          disabled: true,
        },
        {
          title: "AI.Chat API",
          description:
            "회사 고유 자료를 참고해 의도에 알맞은 답변을 생성합니다.",
          href: "/products/ai-chat",
        },
      ],
    },
    {
      title: "Careers",
      href: "https://careers.softly.ai/?utm_source=homepage&utm_medium=banner&utm_campaign=careers",
    },
    {
      title: "Company",
      items: [
        {
          title: "About",
          href: "/about",
        },
        {
          title: "Blog",
          href: "https://blog.softly.ai/?utm_source=homepage&utm_medium=banner&utm_campaign=blog",
        },
        {
          title: "Publication",
          href: "/publication",
        },
        {
          title: "News",
          href: "/news",
        },
      ],
    },
  ],
  footer: [
    {
      title: "PRODUCT",
      items: [
        { title: "AI.LookUp", href: "" },
        { title: "AI.Chat API", href: "/products/ai-chat" },
      ],
    },
    {
      title: "Careers",
      href: "https://blog.softly.ai/?utm_source=homepage&utm_medium=banner&utm_campaign=blog",
    },
    {
      title: "COMPANY",
      items: [
        { title: "About", href: "/about" },
        {
          title: "Blog",
          href: "https://blog.softly.ai/?utm_source=homepage&utm_medium=banner&utm_campaign=blog",
        },
        { title: "Publication", href: "/publication" },
        { title: "News", href: "/news" },
      ],
    },
  ],
};

export const socialConfig = {
  linkedin:
    "https://www.linkedin.com/company/softly-ai/?utm_source=homepage&utm_medium=banner&utm_campaign=linkedin",
  blog: "https://blog.softly.ai/?utm_source=homepage&utm_medium=banner&utm_campaign=blog",
};
