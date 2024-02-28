import Link from "next/link";

import { ctaConfigV2 } from "@/config/site";

import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Icons } from "../ui/icons";

interface ProductsProps {}

export function Products(props: ProductsProps) {
  return (
    <section className="pb-20">
      <div className="container flex flex-col items-center">
        <header>
          <h2 className="mb-16 mt-20 text-[34px] font-extrabold tracking-[-0.035em]">
            Meet our products
          </h2>
        </header>
        <ul className="w-full space-y-6 tablet:max-w-4xl">
          <li>
            <ProductBento
              {...ctaConfigV2.products.aiClinicCoordinator}
              ctaText="Learn more"
              imgSrc="/images/product-3.png"
            />
          </li>
          <li>
            <ProductBento
              {...ctaConfigV2.products.aiLookUp}
              ctaText="Try for free"
              imgSrc="/images/product-4.png"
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
  ctaText: string;
  external: boolean;
}

function ProductBento({
  imgSrc,
  label,
  forWhom,
  href,
  external,
  ctaText,
}: BentoProps) {
  return (
    <div className="w-full rounded-xl">
      <div className="grid h-full grid-cols-1 justify-between gap-0 px-8 tablet:grid-cols-2 tablet:gap-10">
        <div className="img-box flex-1">
          {imgSrc && (
            <div className="relative aspect-1 h-full w-full">
              <div
                className="absolute left-0 top-0 aspect-[inherit] h-full w-full rounded-xl"
                style={{
                  background: `url(${imgSrc}) center top / cover no-repeat`,
                }}
              ></div>
            </div>
          )}
        </div>
        <div className="flex h-full flex-1 flex-col justify-between py-4 tablet:py-12">
          <div className="shrink-0">
            <div className="pb-6">
              <p className="text-xs font-medium text-muted-foreground">
                {forWhom}
              </p>
              <h2 className="text-pretty text-2xl font-extrabold leading-10 tracking-tight">
                {label}
              </h2>
            </div>
            <ul className="ml-4 space-y-2">
              <li className="list-outside list-disc text-pretty text-sm text-secondary-foreground/80">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Repellendus neque ducimus iure?
              </li>
              <li className="list-outside list-disc text-pretty text-sm text-secondary-foreground/80">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Repellendus neque ducimus iure?
              </li>
              <li className="list-outside list-disc text-pretty text-sm text-secondary-foreground/80">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Repellendus neque ducimus iure?
              </li>
            </ul>
          </div>
          <div>
            <Button
              className="h-auto rounded-full px-6 py-2 text-sm font-semibold leading-[23px]"
              asChild
            >
              <Link target={external ? "_blank" : "_self"} href={href}>
                {ctaText}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// interface BentoProps {
//   imgSrc: string;
//   label: string;
//   forWhom: string;
//   href: string;
//   external: boolean;
// }

// function ProductBento({ imgSrc, label, forWhom, href, external }: BentoProps) {
//   return (
//     <Link href={href} target={external ? "_blank" : "_parent"}>
//       <div className="relative flex max-h-[360px] w-full flex-col overflow-hidden rounded-xl bg-white shadow-[0px_0px_7px_0px_rgba(179,179,179,0.25)]  transition tablet:rounded-3xl">
//         {imgSrc && (
//           <div className="relative aspect-1 h-full w-full">
//             <div
//               className="absolute left-0 top-[24px] aspect-[inherit] h-full w-full"
//               style={{
//                 background: `url(${imgSrc}) center top / cover no-repeat`,
//               }}
//             ></div>
//           </div>
//         )}
//         <div className="relative bg-white px-4 pb-4 tablet:px-9 tablet:pb-7">
//           <div className="absolute -top-10 left-0 z-20 h-10 w-full bg-gradient-to-b from-[rgba(255,255,255,0)] to-[white] tablet:-top-24 tablet:h-24"></div>
//           <div className="relative z-10 flex max-w-md flex-col tablet:max-w-lg">
//             <p className="text-xs font-medium text-muted-foreground tablet:text-sm">
//               {forWhom}
//             </p>
//             <h2 className="text-balance break-keep text-xl font-bold tracking-tight text-card-foreground tablet:text-2xl">
//               {label}
//             </h2>
//           </div>
//         </div>
//       </div>
//     </Link>
//   );
// }
