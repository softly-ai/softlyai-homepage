import { NavConfig, SiteConfig } from "@/types";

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
  verifications: { google: "7kPohPfODRH3_ioFrKzJTz0xM-qeERHFJ2XvtxWQj84" },
};

export const navConfig: SiteConfig = {
  mainNav: [
    {
      title: "Product",
      products: [
        {
          title: "Clinic Coordinator API",
          description: "온라인 의료 서비스를 위한 AI 코디네이터.",
          href: "/clinic-coordinator-api",
        },
        {
          title: "AILookUp",
          description:
            "기업 분석 및 시장 동향 정보를 간편하게 정리해주는 AI 어시스턴트, AI LookUp을 사용하여 DART, 재무제표, 뉴스, 산업 리포트 등 다양한 문서에서 필요한 정보를 검색하세요.",
          href: "https://ai-lookup.softly.ai/?utm_source=homepage&utm_medium=navigation&utm_campaign=ai-lookup",
          external: true,
          comingSoon: true,
        },
      ],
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
          href: "https://blog.softly.ai/?utm_source=homepage&utm_medium=navigation&utm_campaign=blog",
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
    {
      title: "Careers",
      href: "https://careers.softly.ai/?utm_source=homepage&utm_medium=navigation&utm_campaign=careers",
      external: true,
    },
  ],
};

export const navConfigV2: NavConfig = {
  mainNav: [
    {
      label: "Products",
      products: [
        {
          title: "AI Clinic Coordinator",
          description: "온라인 의료 서비스를 위한 AI 병원코디네이터",
          version: "production",
          href: "/ai-clinic-coordinator",
        },
        {
          title: "AILookUp",
          description: "기업 분석을 위한 당신만의 RA",
          version: "beta",
          href: "https://ai-lookup.softly.ai/?utm_source=homepage&utm_medium=navigation&utm_campaign=ai-lookup",
        },
      ],
    },
    {
      label: "Company",
      links: [
        { label: "About", href: "/about" },
        {
          label: "Blog",
          href: "https://blog.softly.ai/?utm_source=homepage&utm_medium=navigation&utm_campaign=blog",
          external: true,
        },
        { label: "Publications", href: "/publications" },
        { label: "News", href: "/news" },
      ],
    },
    {
      label: "Careers",
      external: true,
      href: "https://careers.softly.ai/?utm_source=homepage&utm_medium=navigation&utm_campaign=careers",
    },
  ],
};

export const ctaConfigV2 = {
  homepage: {
    label: "Request a demo",
    href: "https://calendly.com/softly-ai/clinic-coordinator-api",
  },
};

export const socialConfig = {
  linkedin:
    "https://www.linkedin.com/company/softly-ai/?utm_source=homepage&utm_medium=navigation&utm_campaign=linkedin",
  blog: "https://blog.softly.ai/?utm_source=homepage&utm_medium=navigation&utm_campaign=blog",
};

export const ctaConfig = {
  homepage: {
    ctaText:
      "Clinic Coordinator API가 우리 회사에 적용되었을 때 모습이 궁금하신가요?",
    buttonText: "Request a demo",
    url: "https://calendly.com/softly-ai/clinic-coordinator-api",
    external: true,
  },
  forInvestor: {
    url: "https://ai-lookup.softly.ai/",
    external: true,
  },
  clinicalCoordinator: {
    url: "/clinic-coordinator-api",
    external: false,
  },
  career: {
    ctaText: "We are always looking for people to join our team",
    buttonText: "View Careers",
    url: "https://careers.softly.ai/",
    external: true,
  },
};
