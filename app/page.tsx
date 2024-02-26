import { SoftlyProducts } from "@/components/home/softly-products";
import { TechnicalFeatures } from "@/components/home/technical-features";
import { TrustedBy } from "@/components/home/trusted-by";
import { HomepageHero } from "@/components/homepage/hero";

export default function Home() {
  return (
    <>
      <HomepageHero />
      <SoftlyProducts />
      <TrustedBy />
      <TechnicalFeatures />
    </>
  );
}
