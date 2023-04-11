import Link from "next/link";
import React from "react";

export default function AboutCTABanner() {
  return (
    <div>
      <div className="app-container mb-[60px]">
        <div className="text-center rounded bg-yellow100 pt-[60px] pb-12 px-5 flex flex-col items-center justify-between gap-6">
          <h3 className="text-headline4 font-extrabold text-gray900 md:text-headline3">
            We are always looking for pople to join our team
          </h3>
          <div>
            <Link href="https://careers.softly.ai/" className="cta button" target="_blank" rel="noopener noreferrer">
              Join Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
