import { FAQ as ProductFAQ } from "@/components/faq";
import { Spacer } from "@/components/spacer";

import { Section } from "./section";

interface FAQProps {}

export function FAQ(props: FAQProps) {
  return (
    <Section>
      <ProductFAQ />
    </Section>
  );
}
