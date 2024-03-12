import Image from "next/image";
import Link from "next/link";

import { navConfig, socialConfig } from "@/config/site";

import { Icons } from "@/components/ui/icons";

export default function SiteFooter() {
  return (
    <footer className="container my-14 tablet:my-20">
      <div className="flex flex-col justify-between gap-8 tablet:flex-row">
        <div className="space-y-3">
          <Icons.logo />
          <div className="social-group flex items-center">
            <Link
              className="p-0.5 transition-opacity hover:opacity-80"
              target="_blank"
              href={socialConfig.linkedin}
            >
              <Icons.linkedin className="h-[26px] w-[26px] text-muted-foreground" />
            </Link>
            <Link
              className="p-0.5 transition-opacity hover:opacity-80"
              target="_blank"
              href={socialConfig.blog}
            >
              <Icons.blog className="h-[26px] w-[26px] text-muted-foreground" />
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8">
          {navConfig.mainNav
            .filter((nav) => !nav.href)
            .map((nav) => (
              <div className="flex flex-col gap-3" key={nav.label}>
                <label className="text-sm font-semibold">{nav.label}</label>
                <ul className="space-y-2 text-sm">
                  {nav.products &&
                    nav.products.map((product) => (
                      <li key={product.title}>
                        <Link
                          className="transition-opacity hover:opacity-60"
                          target={product.external ? "_blank" : "_self"}
                          href={product.href}
                        >
                          {product.title}
                        </Link>
                      </li>
                    ))}
                  {nav.links &&
                    [
                      {
                        label: "Careers",
                        href: "https://careers.softly.ai/?utm_source=homepage&utm_medium=navigation&utm_campaign=careers",
                        external: true,
                      },
                      ...nav.links,
                    ].map((link) => (
                      <li key={link.label}>
                        <Link
                          className="transition-opacity hover:opacity-60"
                          target={link.external ? "_blank" : "_self"}
                          href={link.href}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
        </div>
      </div>
      <hr className="my-10" />
      <div className="flex flex-col items-center justify-between gap-4 tablet:flex-row">
        <div className="space-y-2.5">
          <p className="w-full text-pretty text-center font-kr text-2xs font-light text-secondary-foreground tablet:text-left tablet:text-xs">
            회사명: (주)소프트리에이아이 | 대표자: 박성준 | 사업자등록번호:
            843-81-02613
            <br />
            주소: 서울특별시 강남구 역삼로 165 해성빌딩 팁스타운, 5층 C |
            연락처: contact@softly.ai
          </p>
          <p className="w-full text-pretty text-center text-2xs text-secondary-foreground tablet:text-left tablet:text-xs">
            2024 © SoftlyAI. All Rights Reserved
          </p>
        </div>
        <div className="logo-box grid grid-cols-3 gap-1">
          <div className="flex flex-1 flex-col items-center justify-between gap-1.5 p-1 pt-0">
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
              <p className="text-2xs font-light">
                ISO 27001 Certification <br />
                Granted (Dec 22, 2023)
              </p>
            </header>
          </div>
          <div className="flex flex-1 flex-col items-center justify-between gap-1.5 p-1 opacity-60">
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
              <p className="text-2xs font-light">
                SOC2
                <br />
                Coming Soon
              </p>
            </header>
          </div>
          <div className="flex flex-1 flex-col items-center justify-between gap-1.5 p-1 opacity-60">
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
              <p className="text-2xs font-light">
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
