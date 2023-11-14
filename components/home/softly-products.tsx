import { FadeIn } from "@/components/animated/fade-in";
import { FeaturesBento } from "@/components/home/products-bento";

interface SoftlyProductsProps {}

export function SoftlyProducts(props: SoftlyProductsProps) {
  return (
    <FadeIn className="container space-y-12 py-[100px] desktop:space-y-20 desktop:py-[140px]">
      <FeaturesBento header="Meet Our Products" />
    </FadeIn>
  );
}
