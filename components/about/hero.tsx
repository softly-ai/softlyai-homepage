import { FadeIn } from "@/components/animated/fade-in";

interface AboutHeroProps {}

export function AboutHero(props: AboutHeroProps) {
  return (
    <section>
      <FadeIn noVertical>
        <div className="container space-y-4 py-[180px] desktop:space-y-5 desktop:py-60 desktop:text-center">
          <FadeIn noVertical delay={0.05}>
            <h2 className="text-center text-4xl font-semibold tracking-tight desktop:text-5xl">
              We help people focus on what matters the most
            </h2>
          </FadeIn>
          <FadeIn noVertical delay={0.15}>
            <p className="mx-auto max-w-3xl text-balance text-center text-sm leading-6 desktop:text-[18px]">
              In an age of information overload, <br /> SoftlyAI is your compass
              - guiding you toward the information that matters most.
            </p>
          </FadeIn>
        </div>
      </FadeIn>
    </section>
  );
}
