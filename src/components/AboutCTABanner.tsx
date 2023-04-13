import React from "react";
import Button from "./Button";

export default function AboutCTABanner() {
  return (
    <div>
      <div className="app-container mb-[60px]">
        <div className="text-center rounded bg-yellow100 pt-[60px] pb-12 px-5 flex flex-col items-center justify-between gap-6">
          <h3 className="text-headline4 font-extrabold text-gray900 md:text-headline3">
            We are always looking for people to join our team
          </h3>
          <div>
            <Button filled round href="https://careers.softly.ai/" target="_blank">
              Join Us
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
