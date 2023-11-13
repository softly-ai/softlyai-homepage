import publications from "@/fixtures/publication";

import { Publication } from "@/components/publication";

export default function Page() {
  return (
    <>
      <section className="bg-black text-white ">
        <div className="container space-y-4 pb-[80px] pt-[120px] desktop:pb-[120px] desktop:pt-[160px]">
          <h2 className="text-[32px] font-semibold tracking-tight desktop:text-5xl">
            Publications
          </h2>
          <p className="text-sm leading-6 text-zinc-100 desktop:text-base">
            SoftlyAI의 최신 연구들을 탐색해보세요.
          </p>
        </div>
      </section>
      <section className="container py-10 desktop:py-20">
        {publications.map((publication) => (
          <Publication key={publication.title} {...publication} />
        ))}
      </section>
    </>
  );
}
