import Link from "next/link";

import { FadeIn } from "@/components/animated/fade-in";
import { Button } from "@/components/ui/button";

interface CTAProps {
  ctaText: string;
  buttonText: string;
  url: string;
  external: boolean;
}

export function CTA({ ctaText, buttonText, url, external }: CTAProps) {
  return (
    <section className="bg-black">
      <FadeIn className="container flex flex-col items-center justify-center gap-8 py-20">
        <h2 className="text-center text-xl font-semibold text-white desktop:text-2xl">
          {ctaText}
        </h2>
        <Button className="text-base font-semibold" asChild>
          <Link target={external ? "_blank" : "_self"} href={url}>
            {buttonText}
          </Link>
        </Button>
      </FadeIn>
    </section>
  );
}
