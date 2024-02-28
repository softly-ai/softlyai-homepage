import { CTA } from "@/components/clinic-coordinator/cta";
import { FAQ } from "@/components/clinic-coordinator/faq";
import { ClinicCoordinatorHero } from "@/components/clinic-coordinator/hero";
import { Revolutionize } from "@/components/clinic-coordinator/revolutionize";
import { Trustful } from "@/components/clinic-coordinator/trustful";

export default function AIClinicCoordinatorPage() {
  return (
    <>
      <ClinicCoordinatorHero />
      <Revolutionize />
      <Trustful />
      <FAQ />
      <CTA
        text={<h2>CTA text</h2>}
        buttonText={"btn text"}
        href={""}
        external={false}
      />
    </>
  );
}
