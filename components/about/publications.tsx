import Link from "next/link";

import { FadeIn } from "@/components/animated/fade-in";
import { PublicationOrNewsCard } from "@/components/publication-or-news-card";
import { Icons } from "@/components/ui/icons";

interface PublicationsProps {}

export function Publications(props: PublicationsProps) {
  return (
    <FadeIn className="bg-[#fafafa] py-12 pb-[120px] tablet:pb-[140px] tablet:pt-[92px]">
      <div className="container">
        <header>
          <FadeIn>
            <h2 className="my-12 text-center text-3xl font-bold tracking-tighter tablet:text-5xl">
              Our Publications
            </h2>
          </FadeIn>
        </header>
        <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-4">
          <FadeIn delay={0.05}>
            <PublicationOrNewsCard
              meta="ACL 2023"
              title="Towards standardizing Korean Grammatical Error Correction: Datasets and Annotation"
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <PublicationOrNewsCard
              meta="ACL 2023 demo"
              title="XMD: An End-to-End Framework for Interactive Explanation-Based Debugging of NLP Models"
            />
          </FadeIn>
          <FadeIn delay={0.15}>
            <PublicationOrNewsCard
              meta="EACL 2023"
              title="AutoTriggER: Named Entity Recognition with Auxiliary Trigger Extraction"
            />
          </FadeIn>
          <FadeIn delay={0.2} className="col-span-1 row-span-1">
            <Link className="h-full w-full" href="/publications">
              <div className="group flex h-full min-h-[212px] items-center justify-center bg-[#e7e5e47f] p-6 py-0 text-base font-medium text-card-foreground desktop:p-9">
                SoftlyAI 논문 더보기{" "}
                <Icons.arrowRight className="h-6 w-6 translate-x-2 text-card-foreground transition-transform group-hover:translate-x-3" />
              </div>
            </Link>
          </FadeIn>
        </div>
      </div>
    </FadeIn>
  );
}
