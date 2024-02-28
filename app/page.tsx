import { CTA } from "@/components/clinic-coordinator/cta";
import { HomepageHero } from "@/components/homepage/hero";
import { LogoRails } from "@/components/homepage/logo-rails";
import { Products } from "@/components/homepage/products";
import { TechnicalFeatures } from "@/components/homepage/technical-features";
import { TechnicalSafety } from "@/components/homepage/technical-safety";
import { TrustedBy } from "@/components/homepage/trusted-by";

export default function Home() {
  return (
    <>
      <HomepageHero />
      <LogoRails />
      <Products />
      {/* <TrustedBy /> */}
      <TechnicalFeatures />
      <TechnicalSafety />
      <CTA
        text={
          <>
            Work with your <br /> AI associates today
          </>
        }
        buttonText={""}
        href={""}
        external={false}
      />
    </>
  );
}
