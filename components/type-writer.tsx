"use client";

import React, { useEffect, useState } from "react";
import { TypeAnimation } from "react-type-animation";

interface TypeWriterProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string;
}

export function TypeWriter({ text, className }: TypeWriterProps) {
  const [startAnimation, setStartAnimation] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current && !hasAnimated) {
        const { top, bottom } = sectionRef.current.getBoundingClientRect();
        const inView = top < window.innerHeight && bottom > 0;
        if (inView) {
          setStartAnimation(true);
          setHasAnimated(true); // Set this to prevent future animations
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasAnimated]); // Depend on hasAnimated to prevent re-adding listener

  return (
    <div ref={sectionRef}>
      {startAnimation && (
        <TypeAnimation
          splitter={(str) => str.split(/(?= )/)}
          sequence={[text]}
          speed={{ type: "keyStrokeDelayInMs", value: 100 }}
          wrapper="p"
          cursor={false}
          className={className}
        />
      )}
    </div>
  );
}
