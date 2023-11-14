import Link from "next/link";

import { FadeIn } from "@/components/animated/fade-in";
import { PublicationOrNewsCard } from "@/components/publication-or-news-card";
import { Icons } from "@/components/ui/icons";

interface PublicationsProps {}

export function Publications(props: PublicationsProps) {
  return (
    <FadeIn className="container space-y-12 py-[100px] desktop:space-y-20 desktop:py-[140px]">
      <header>
        <FadeIn>
          <h2 className="text-center text-3xl font-semibold text-zinc-300 desktop:text-[40px]">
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
            <div className="group flex  h-full min-h-[212px] items-center justify-center border border-zinc-800 bg-zinc-800/20 p-6 py-0 text-base font-medium desktop:p-9">
              SoftlyAI 논문 더보기{" "}
              <Icons.arrowRight className="h-6 w-6 translate-x-2 transition-transform group-hover:translate-x-3" />
            </div>
          </Link>
        </FadeIn>
      </div>
    </FadeIn>
  );
}
