import Link from "next/link";

import { navConfig, socialConfig } from "@/config/site";

import { Icons } from "@/components/ui/icons";

export default function SiteFooter() {
  return (
    <footer className="container my-20">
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
        <div className="grid grid-cols-2 gap-8 tablet:grid-cols-2">
          {navConfig.mainNav
            .filter((nav) => !nav.href)
            .map((nav) => (
              <div key={nav.label}>
                <label>
                  <h2 className="my-3 text-[13px] font-semibold leading-[18px] text-foreground">
                    {nav.label}
                  </h2>
                </label>
                <ul className="space-y-2 text-[13px] leading-[18px] text-foreground">
                  {nav.products &&
                    nav.products.map((product) => (
                      <li key={product.title}>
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
            ))}
        </div>
      </div>
      <hr className="my-10" />
      <div className="flex flex-col items-center justify-between gap-6 tablet:flex-row">
        <div className="space-y-2.5 text-xs font-light tracking-[0.05px] text-secondary-foreground">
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
        <div className="logo-box grid grid-cols-3 tablet:order-last">
          <div className="flex flex-1 flex-col items-center justify-between gap-4 p-1 pt-0">
            <div className="relative aspect-square h-14 w-14 flex-1">
              <div
                className="absolute left-0 top-0 aspect-[inherit] h-full w-full"
                style={{
                  background: `url("/images/iso-logo.png") center center / contain no-repeat`,
                }}
              ></div>
            </div>
            <header className="flex-1 space-y-4 text-center">
              <p className="text-[10px] font-light leading-[14px] text-foreground">
                ISO 27001 Certification <br />
                Granted (Dec 22, 2023)
              </p>
            </header>
          </div>
          <div className="flex flex-1 flex-col items-center justify-between gap-4 p-1 opacity-60">
            <div className="relative aspect-square h-14 w-14 flex-1">
              <div
                className="absolute left-0 top-0 aspect-[inherit] h-full w-full"
                style={{
                  background: `url("/images/soc-logo.png") center center / contain no-repeat`,
                }}
              ></div>
            </div>
            <header className="flex-1 space-y-4 text-center">
              <p className="text-[10px] font-light leading-[14px] text-foreground">
                SOC2
                <br />
                Coming Soon
              </p>
            </header>
          </div>
          <div className="flex flex-1 flex-col items-center justify-between gap-4 p-1 opacity-60">
            <div className="relative aspect-square h-14 w-14 flex-1">
              <div
                className="absolute left-0 top-0 aspect-[inherit] h-full w-full"
                style={{
                  background: `url("/images/hipaa-logo.png") center center / contain no-repeat`,
                }}
              ></div>
            </div>
            <header className="flex-1 space-y-4 text-center">
              <p className="text-[10px] font-light leading-[14px] text-foreground">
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
