import React from "react";

type Props = React.PropsWithChildren<{}>;

// eslint-disable-next-line no-unused-vars
export default function HomePursuade(props: Props) {
  return (
    <div className="bg-gray900">
      <div className="app-container py-16 flex flex-col gap-10 md:py-20 md:gap-16">
        <div className="text-container">
          <p className="subtitle text-label text-center">why can we do this well?</p>
          <h3 className="text-headline5 font-extrabold text-center md:text-headline4">
            NLP 관련 전문적 지식과 깊은 이해도, 풍부한 실무 및 연구적 경험을 바탕으로 합리적인 AI 솔루션을 제공합니다.
          </h3>
        </div>
      </div>
    </div>
  );
}
