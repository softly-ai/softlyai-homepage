/* eslint-disable tailwindcss/enforces-negative-arbitrary-values */
interface BentoCardProps {
  title: string;
  description: string;
  imgSrc: string;
}

export function BentoCard({ title, description, imgSrc }: BentoCardProps) {
  return (
    <div className="relative flex max-h-[600px] w-full flex-col overflow-hidden rounded-xl border border-[#333] bg-[#070904] transition hover:shadow-[0_0_60px_-15px_hsla(219,91%,60%,0.2)] md:rounded-3xl md:pl-10 md:pt-10">
      <div aria-hidden="true" className="resources_stroke"></div>
      <div className="px-5 pt-4 ">
        <div className="relative z-10 mb-8 flex max-w-md flex-col gap-2">
          <h3 className="text-xl font-medium text-white md:text-3xl">
            {title}
          </h3>
          <p className=" text-base font-medium text-[#FFFFFF]/[0.64]">
            {description}
          </p>
        </div>

        <div className="absolute bottom-0 left-0 z-20 h-20 w-full bg-gradient-to-b from-[rgba(0,0,0,0)] to-[#04060b]"></div>
        <div className="aspect-1 relative h-full w-full">
          <div
            className="absolute left-0 top-0 aspect-[inherit] h-full w-full"
            // style='background: url("/landing/features/card-examples/ask.png") center top / contain no-repeat; opacity: 1;'
          ></div>
        </div>
      </div>
    </div>
  );
}
