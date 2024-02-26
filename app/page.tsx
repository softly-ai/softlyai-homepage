import { HomepageHero } from "@/components/homepage/hero";
import { Products } from "@/components/homepage/products";
import { TechnicalFeatures } from "@/components/homepage/technical-features";
import { TrustedBy } from "@/components/homepage/trusted-by";

export default function Home() {
  return (
    <>
      <HomepageHero />
      <Products />
      <TrustedBy />
      <TechnicalFeatures />
    </>
  );
}
