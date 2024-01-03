import { SiteConfig } from "@/types";

import { objToQueryString } from "@/lib/utils";

export const siteConfig = {
  name: "SoftlyAI",
  description:
    "Start an information-intensive and engaging conversation with your custom AI.",
  url: "https://softly.ai",
  ogImage: "https://softly.ai/og.png",
  links: {
    facebook: "https://www.facebook.com/SoftlyAI",
    linkedin: "https://www.linkedin.com/company/softly-ai/",
    blog: "https://blog.softly.ai/",
  },
};

export const utmConfig = {
  aiLookup: {
    banner: {
      utm_source: "homepage",
      utm_medium: "banner",
      utm_campaign: "ai-lookup",
    },
    hero: {
      utm_source: "homepage",
      utm_medium: "hero",
      utm_campaign: "ai-lookup",
    },
    productBento: {
      utm_source: "homepage",
      utm_medium: "product",
      utm_campaign: "ai-lookup",
    },
  },
  careers: {
    utm_source: "homepage",
    utm_medium: "banner",
    utm_campaign: "careers",
  },
  blog: {
    utm_source: "homepage",
    utm_medium: "banner",
    utm_campaign: "blog",
  },
  linkedIn: {
    utm_source: "homepage",
    utm_medium: "banner",
    utm_campaign: "linkedin",
  },
};

export const navConfig: SiteConfig = {
  mainNav: [
    {
      title: "Product",
      items: [
        {
          title: "AI LookUp",
          description:
            "기업 분석 및 시장 동향 정보를 간편하게 정리해주는 AI 어시스턴트, AI LookUp을 사용하여 DART, 재무제표, 뉴스, 산업 리포트 등 다양한 문서에서 필요한 정보를 검색하세요.",
          href:
            "https://ai-lookup.softly.ai/" +
            objToQueryString(utmConfig.aiLookup.productBento),
          external: true,
        },
        {
          title: "AI Chat API",
          description:
            "24/7 딜레이없이 고객을 응대하는 AI 챗봇을 통해 더 많은 구매 고객을 확보하세요.",
          href: "/ai-chat",
        },
      ],
    },
    {
      title: "Careers",
      href: "https://careers.softly.ai/" + objToQueryString(utmConfig.careers),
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
          href: "https://blog.softly.ai/" + objToQueryString(utmConfig.blog),
          external: true,
        },
        {
          title: "Publications",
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
    "https://www.linkedin.com/company/softly-ai/" +
    objToQueryString(utmConfig.linkedIn),
  blog: "https://blog.softly.ai/" + objToQueryString(utmConfig.blog),
};

export const ctaConfig = {
  homepage: {
    ctaText: "AI Chat API가 우리 회사에 적용되었을 때 모습이 궁금하신가요?",
    buttonText: "Start free trial",
    url: "https://195cgp443hh.typeform.com/to/Gl4kaMrY",
    external: true,
  },
  forInvestor: {
    url: "https://ai-lookup.softly.ai/",
    external: true,
  },
  forCRM: {
    url: "/ai-chat",
    external: false,
  },
  career: {
    ctaText: "We are always looking for people to join our team",
    buttonText: "View Careers",
    url: "https://careers.softly.ai/",
    external: true,
  },
};
