import Image from "next/image";
import Link from "next/link";

import { navConfig, socialConfig } from "@/config/site";

import { Icons } from "@/components/ui/icons";

import { TextLink } from "./ui/link";

export default function SiteFooter() {
  return (
    <footer className="container my-9 tablet:my-11">
      <div className="flex flex-col justify-between gap-6 tablet:flex-row">
        <div>
          <Icons.logo className="h-[46px] w-[124px] tablet:h-[41.55px] tablet:w-[112px]" />
          <div className="social-group flex items-center opacity-70">
            <Link
              className="p-1 transition-opacity hover:opacity-80"
              target="_blank"
              href={socialConfig.linkedin}
            >
              <Icons.linkedin className="size-6 text-muted-foreground" />
            </Link>
            <Link
              className="p-1 transition-opacity hover:opacity-80"
              target="_blank"
              href={socialConfig.blog}
            >
              <Icons.blog className="size-6 text-muted-foreground" />
            </Link>
          </div>
        </div>
        <div className="flex justify-between tablet:gap-6">
          {navConfig.mainNav
            .filter((nav) => !nav.href)
            .map((nav) => (
              <div className="flex w-[132px] flex-col gap-3 " key={nav.label}>
                <label className="text-2 font-semibold">{nav.label}</label>
                <ul className="space-y-2 text-2">
                  {nav.products &&
                    nav.products.map((product) => (
                      <li key={product.title}>
                        <TextLink
                          variant="underline"
                          size="md"
                          className="font-normal"
                          target={product.external ? "_blank" : "_self"}
                          href={product.href}
                        >
                          {product.title}
                        </TextLink>
                      </li>
                    ))}
                  {nav.links &&
                    [
                      ...nav.links,
                      {
                        label: "Careers",
                        href: "https://careers.softly.ai/?utm_source=homepage&utm_medium=navigation&utm_campaign=careers",
                        external: true,
                      },
                    ].map((link) => (
                      <li key={link.label}>
                        <TextLink
                          variant="underline"
                          size="md"
                          className="font-normal"
                          target={link.external ? "_blank" : "_self"}
                          href={link.href}
                        >
                          {link.label}
                        </TextLink>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
        </div>
      </div>
      <hr className="my-7" />
      <div className="flex flex-col items-center justify-between gap-4 tablet:flex-row">
        <div className="space-y-2">
          <p className="w-full text-pretty text-center text-1 font-normal text-muted-foreground tablet:text-left tablet:text-xs">
            회사명: (주)소프트리에이아이 | 대표자: 박성준 | 사업자등록번호:
            843-81-02613
            <br />
            주소: 서울특별시 강남구 역삼로 165 해성빌딩 팁스타운, 5층 C |
            연락처: contact@softly.ai
          </p>
          <p className="w-full text-pretty text-center text-1 font-normal text-muted-foreground tablet:text-left tablet:text-xs">
            2024 © SoftlyAI. All Rights Reserved
          </p>
        </div>
        <div className="logo-box flex gap-2">
          <div className="flex min-w-[126px] flex-1 flex-col items-center justify-between gap-1 pt-0">
            <div className="relative aspect-square h-[52px] w-[52px]">
              <Image
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                src="/images/iso-logo.png"
                alt="ISO Certification"
              />
            </div>
            <header className="flex-1 space-y-4 text-center">
              <p className="text-1 font-light text-muted-foreground">
                ISO 27001 Certification <br />
                Granted (Dec 22, 2023)
              </p>
            </header>
          </div>
          <div className="flex flex-1 flex-col items-center justify-between gap-1 opacity-50">
            <div className="relative aspect-square h-[52px] w-[52px]">
              <Image
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                src="/images/soc-logo.png"
                alt="AICPA SOC 2"
              />
            </div>
            <header className="flex-1 space-y-4 text-center">
              <p className="text-1 font-light text-muted-foreground">
                SOC2
                <br />
                Coming Soon
              </p>
            </header>
          </div>
          <div className="flex min-w-[105px] flex-1 flex-col items-center justify-between gap-1 opacity-50">
            <div className="relative aspect-square h-[52px] w-[52px]">
              <Image
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                src="/images/hipaa-logo.png"
                alt="HIPAA Compliance"
              />
            </div>
            <header className="flex-1 space-y-4 text-center">
              <p className="text-1 font-light text-muted-foreground">
                HIPAA Compliacnce <br />
                Coming Soon
              </p>
            </header>
          </div>
        </div>
      </div>
    </footer>
  );
}
