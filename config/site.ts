import { NavConfig, SiteConfig } from "@/types";

export const siteConfig = {
  name: "SoftlyAI",
  description:
    "Start streamlining your workflows and focus on what matters the most with our AI associates",
  url: "https://softly.ai",
  ogImage: "https://softly.ai/og.png",
  links: {
    facebook: "https://www.facebook.com/SoftlyAI",
    linkedin: "https://www.linkedin.com/company/softly-ai/",
    blog: "https://blog.softly.ai/",
  },
  verifications: { google: "7kPohPfODRH3_ioFrKzJTz0xM-qeERHFJ2XvtxWQj84" },
};

export const navConfig: NavConfig = {
  mainNav: [
    {
      label: "Product",
      products: [
        {
          title: "AI Clinic Coordinator",
          description: "디지털 헬스케어 서비스를 위한 AI 병원코디네이터",
          version: "production",
          href: "/ai-clinic-coordinator",
        },
        {
          title: "AILookUp",
          description: "기업 분석을 위한 당신만의 RA",
          version: "beta",
          external: true,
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
  products: {
    aiClinicCoordinator: {
      label: "AI Clinic Coordinator",
      forWhom: "For Healthcare Providers",
      href: "/ai-clinic-coordinator",
      external: false,
    },
    aiLookUp: {
      label: "AILookUp",
      forWhom: "For Finance Professionals",
      href: "https://ai-lookup.softly.ai/",
      external: true,
    },
  },
  career: {
    ctaText: "We are always looking for people to join our team",
    buttonText: "View Careers",
    href: "https://careers.softly.ai/",
    external: true,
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
