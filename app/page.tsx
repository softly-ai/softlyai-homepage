import { TechnicalFeatures } from "@/components/home/technical-features";
import { HomepageHero } from "@/components/homepage/hero";
import { Products } from "@/components/homepage/products";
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
