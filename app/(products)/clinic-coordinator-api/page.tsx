import { Banner } from "./banner";
import { Benefits } from "./benefits";
import { CTA } from "./cta";
import { FAQ } from "./faq";
import { Features } from "./features";
import { TechnicalSafety } from "./technical-safety";
import { UsedBy } from "./used-by";

export default function Page() {
  return (
    <div className="bg-black">
      <Banner />
      <Benefits />
      <TechnicalSafety />
      <Features />
      <UsedBy />
      <CTA />
    </div>
  );
}
