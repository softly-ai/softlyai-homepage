import Link from "next/link";

import { ctaConfigV2 } from "@/config/site";

interface ProductsProps {}

export function Products(props: ProductsProps) {
  return (
    <section className="py-12 tablet:py-20">
      <div className="container flex flex-col items-center">
        <header>
          <h2 className="my-12 text-3xl font-bold tracking-tighter tablet:text-5xl">
            Meet Our Products
          </h2>
        </header>
        <ul className="grid w-full grid-cols-1 gap-6 tablet:grid-cols-2">
          <li>
            <ProductBento
              {...ctaConfigV2.products.aiClinicCoordinator}
              imgSrc="/images/product-1.png"
            />
          </li>
          <li>
            <ProductBento
              {...ctaConfigV2.products.aiLookUp}
              imgSrc="/images/product-2.png"
            />
          </li>
        </ul>
      </div>
    </section>
  );
}

interface BentoProps {
  imgSrc: string;
  label: string;
  forWhom: string;
  href: string;
  external: boolean;
}

function ProductBento({ imgSrc, label, forWhom, href, external }: BentoProps) {
  return (
    <Link href={href} target={external ? "_blank" : "_parent"}>
      <div className="relative flex max-h-[280px] w-full flex-col overflow-hidden rounded-xl border transition hover:shadow-[0_0_60px_-15px_hsla(219,91%,60%,0.2)] tablet:max-h-[400px] tablet:rounded-3xl">
        {imgSrc && (
          <div className="relative aspect-1 h-full w-full">
            <div
              className="absolute left-0 top-0 aspect-[inherit] h-full w-full"
              style={{
                background: `url(${imgSrc}) center top / contain no-repeat`,
              }}
            ></div>
          </div>
        )}
        <div className="relative px-4 pb-4 tablet:px-9 tablet:pb-9">
          <div className="absolute -top-10 left-0 z-20 h-10 w-full bg-gradient-to-b from-[rgba(255,255,255,0)] to-[white] tablet:-top-24 tablet:h-24"></div>
          <div className="relative z-10 flex max-w-md flex-col tablet:max-w-lg">
            <p className="text-xs font-medium text-muted-foreground tablet:text-sm">
              {forWhom}
            </p>
            <h2 className="text-balance break-keep text-xl font-bold tracking-tight text-card-foreground tablet:text-3xl">
              {label}
            </h2>
          </div>
        </div>
      </div>
    </Link>
  );
}
