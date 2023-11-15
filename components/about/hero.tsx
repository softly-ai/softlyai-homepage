import { FadeIn } from "@/components/animated/fade-in";

interface AboutHeroProps {}

export function AboutHero(props: AboutHeroProps) {
  return (
    <section className="bg-black text-white ">
      <FadeIn noVertical>
        <div className="container space-y-4 py-[180px] desktop:space-y-5 desktop:py-60 desktop:text-center">
          <FadeIn noVertical delay={0.05}>
            <h2 className="text-4xl font-semibold tracking-tight desktop:text-5xl">
              We help people focus on what matters the most
            </h2>
          </FadeIn>
          <FadeIn noVertical delay={0.15}>
            <p className="text-sm leading-6 text-zinc-100 desktop:text-base">
              In an age of information overload, <br /> SoftlyAI is your compass
              - guiding you toward the information that matters most.
            </p>
          </FadeIn>
        </div>
      </FadeIn>
    </section>
  );
}
