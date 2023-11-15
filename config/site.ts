import { SiteConfig } from "@/types";

const url =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : process.env.NEXT_PUBLIC_VERCEL_URL
    ? process.env.NEXT_PUBLIC_VERCEL_URL
    : "https://softly.ai";

export const siteConfig = {
  name: "SoftlyAI",
  description:
    "Start an information-intensive and engaging conversation with your custom AI.",
  url: url,
  ogImage: `${url}/og.png`,
  links: {
    facebook: "https://www.facebook.com/SoftlyAI",
    linkedin: "https://www.linkedin.com/company/softly-ai/",
    blog: "https://blog.softly.ai/",
  },
};

export const navConfig: SiteConfig = {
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
      external: true,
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
          external: true,
        },
        {
          title: "Publication",
          href: "/publications",
        },
        {
          title: "News",
          href: "/news",
        },
      ],
    },
  ],
};

export const socialConfig = {
  linkedin:
    "https://www.linkedin.com/company/softly-ai/?utm_source=homepage&utm_medium=banner&utm_campaign=linkedin",
  blog: "https://blog.softly.ai/?utm_source=homepage&utm_medium=banner&utm_campaign=blog",
};

export const ctaConfig = {
  homepage: {
    ctaText: "AI.Chat API가 우리 회사에 적용되었을 때 모습이 궁금하신가요?",
    buttonText: "Start free trial",
    url: "https://195cgp443hh.typeform.com/to/Gl4kaMrY",
    external: true,
  },
  forInvestor: {
    url: "https://forms.gle/hLsDG5Th2sQdJSrZA",
    external: true,
  },
  forCRM: {
    url: "/products/ai-chat",
    external: false,
  },
  career: {
    ctaText: "We are always looking for people to join our team",
    buttonText: "View Careers",
    url: "https://careers.softly.ai/",
    external: true,
  },
};
