import Image from "next/image";
import Link from "next/link";

import { navConfig, socialConfig } from "@/config/site";

import { Icons } from "@/components/ui/icons";

export default function SiteFooter() {
  return (
    <footer>
      <div className="container my-16">
        <div className="flex flex-col justify-between tablet:flex-row">
          <div className="space-y-3">
            <Icons.logo />
            <div className="social-group flex items-center">
              <Link
                className="p-0.5"
                target="_blank"
                href={socialConfig.linkedin}
              >
                <Icons.linkedin className="text-muted-foreground" />
              </Link>
              <Link className="p-0.5" target="_blank" href={socialConfig.blog}>
                <Icons.blog className="text-muted-foreground" />
              </Link>
            </div>
          </div>
          <div className="flex flex-wrap gap-6">
            {navConfig.mainNav.map((nav) =>
              nav.href ? (
                <Link
                  key={nav.label}
                  className="my-3 self-start font-medium text-[#171717]"
                  target={nav.external ? "_blank" : "_self"}
                  href={nav.href}
                >
                  {nav.label}
                </Link>
              ) : (
                <div key={nav.label}>
                  <label>
                    <h2 className="my-3 font-medium text-[#171717]">
                      {nav.label}
                    </h2>
                  </label>
                  <ul>
                    {nav.products &&
                      nav.products.map((product) => (
                        <li key={product.title} className="py-1.5">
                          <Link
                            className="text-sm text-[#666666] transition-colors hover:text-black"
                            target={product.external ? "_blank" : "_self"}
                            href={product.href}
                          >
                            {product.title}
                          </Link>
                        </li>
                      ))}
                    {nav.links &&
                      nav.links.map((link) => (
                        <li key={link.label} className="py-1.5">
                          <Link
                            className="text-sm text-[#666666] transition-colors hover:text-black"
                            target={link.external ? "_blank" : "_self"}
                            href={link.href}
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              ),
            )}
          </div>
        </div>
        <hr className="my-10" />
        <div className="flex flex-col justify-between gap-6 tablet:flex-row">
          <div className="space-y-3 text-sm text-[#666666]">
            <p className="w-full text-pretty">
              회사명: (주)소프트리에이아이 | 대표자: 박성준 | 사업자등록번호:
              843-81-02613
              <br />
              주소: 서울특별시 강남구 역삼로 165 해성빌딩 팁스타운, 5층 C |
              연락처: contact@softly.ai
            </p>
            <p className="w-full text-pretty">
              2024 © SoftlyAI. All Rights Reserved
            </p>
          </div>
          <div className="logo-box order-first grid grid-cols-3 tablet:order-last">
            <div className="flex max-w-[120px] flex-1 flex-col items-center justify-between gap-4 p-1 pt-0">
              <div className="relative aspect-1 h-14 w-14 flex-1">
                <div
                  className="absolute left-0 top-0 aspect-[inherit] h-full w-full"
                  style={{
                    background: `url("/images/iso-logo.png") center center / contain no-repeat`,
                  }}
                ></div>
              </div>
              <header className="flex-1 space-y-4 text-center">
                <p className="text-pretty text-xs tracking-tight text-[#a1a1a1]">
                  ISO 27001 Certification Granted <br />
                  (Dec 22, 2023)
                </p>
              </header>
            </div>
            <div className="flex max-w-[120px] flex-1 flex-col items-center justify-between gap-4 p-1">
              <div className="relative aspect-1 h-14 w-14 flex-1">
                <div
                  className="absolute left-0 top-0 aspect-[inherit] h-full w-full"
                  style={{
                    background: `url("/images/soc-logo.png") center center / contain no-repeat`,
                  }}
                ></div>
              </div>
              <header className="flex-1 space-y-4 text-center">
                <p className="text-pretty text-xs tracking-tight text-[#a1a1a1]">
                  SOC2
                  <br />
                  Coming Soon
                </p>
              </header>
            </div>
            <div className="flex max-w-[120px] flex-1 flex-col items-center justify-between gap-4 p-1">
              <div className="relative aspect-1 h-14 w-14 flex-1">
                <div
                  className="absolute left-0 top-0 aspect-[inherit] h-full w-full"
                  style={{
                    background: `url("/images/hipaa-logo.png") center center / contain no-repeat`,
                  }}
                ></div>
              </div>
              <header className="flex-1 space-y-4 text-center">
                <p className="text-pretty text-xs tracking-tight text-[#a1a1a1]">
                  HIPAA Compliacnce <br />
                  Coming Soon
                </p>
              </header>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
