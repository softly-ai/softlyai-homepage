import Link from "next/link";
import React from "react";

export default function AboutCTABanner() {
  return (
    <div className="my-24">
      <div className="app-container">
        <div className="bg-yellow100 rounded  flex flex-col gap-6 items-center text-center py-12 px-6 md:py-16 md:gap-10">
          <h3 className="text-headline4 font-extrabold text-gray900 md:text-headline3">
            Softly AI에 합류할 인재를 기다리고 있습니다.
          </h3>
          <div>
            <Link href="https://careers.softly.ai/" className="cta button" target="_blank" rel="noopener noreferrer">
              합류 여정 자세히 보기
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
