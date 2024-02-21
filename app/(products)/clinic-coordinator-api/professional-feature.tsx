import { FadeIn } from "@/components/animated/fade-in";

/* eslint-disable tailwindcss/classnames-order */
interface ProfessionalFeatureProps {
  title: string;
  description: string;
  imgSrc: string;
}

export function ProfessionalFeature({
  title,
  description,
  imgSrc,
}: ProfessionalFeatureProps) {
  return (
    <FadeIn noVertical className="flex flex-col gap-6">
      <div className="img-box relative aspect-1 h-full w-full flex-1">
        <div
          className="absolute left-0 top-0 aspect-[inherit] h-full w-full rounded"
          style={{
            background: `url("https://sendbird.imgix.net/cms/img_01_2023-06-08-040217_ttxf.png?auto=format,compress&crop=faces&w=680") center center / cover no-repeat`,
          }}
        ></div>
      </div>
      <div className="text-box">
        <h2 className="text-xl font-bold tracking-tight text-[#ededed] tablet:text-2xl">
          {title}
        </h2>
        <p className="mt-2 text-pretty break-keep tracking-tighter text-[#a1a1a1] ">
          {description}
        </p>
      </div>
    </FadeIn>
  );
}
