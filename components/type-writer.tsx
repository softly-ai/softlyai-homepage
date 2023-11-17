"use client";

import React, { useEffect, useState } from "react";
import { TypeAnimation } from "react-type-animation";

interface TypeWriterProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string;
  startOnScroll?: boolean; // New prop to control start on scroll behavior
  role?: Role;
  onComplete?: () => void;
}

export type Role = "USER" | "SYSTEM";
export function TypeWriter({
  text,
  className,
  onComplete,
  role = "USER",
  startOnScroll = false,
}: TypeWriterProps) {
  const [startAnimation, setStartAnimation] = useState(!startOnScroll); // Start animation immediately if not controlled by scroll
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!startOnScroll) {
      return; // If startOnScroll is false, don't add scroll listener
    }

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
  }, [hasAnimated, startOnScroll]); // Depend on hasAnimated to prevent re-adding listener

  return (
    <div ref={sectionRef}>
      {startAnimation && (
        <TypeAnimation
          // splitter={role === "USER" ? undefined : (str) => str.split(/(?= )/)}
          sequence={[text, onComplete ? onComplete : text]}
          speed={{
            type: "keyStrokeDelayInMs",
            value: role === "USER" ? 40 : 20,
          }}
          wrapper="p"
          cursor={false}
          className={className}
        />
      )}
    </div>
  );
}
