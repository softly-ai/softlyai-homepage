import { TechnicalFeatures } from "@/components/home/technical-features";
import { TrustedBy } from "@/components/home/trusted-by";
import { HomepageHero } from "@/components/homepage/hero";
import { Products } from "@/components/homepage/products";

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
