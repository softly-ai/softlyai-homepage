import { HTMLAttributes, useEffect, useRef, useState } from "react";

interface UserChatBubbleProps extends HTMLAttributes<HTMLDivElement> {
  animateOnRender?: boolean;
}

export function UserChatBubble({
  animateOnRender = false,
  children,
}: UserChatBubbleProps) {
  const [isTyping, setIsTyping] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const componentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentElement = componentRef.current; // Capture the current value
    const observer = new IntersectionObserver(
      (entries) => {
        // Check if the element is in the viewport
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        root: null, // relative to the viewport
        threshold: 0.8, // trigger when 10% of the element is in the viewport
      },
    );

    if (componentRef.current) {
      observer.observe(componentRef.current);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, []);

  useEffect(() => {
    let timerId;
    if (isVisible && isTyping) {
      timerId = setTimeout(() => {
        setIsTyping(false);
      }, 1200);
    }
  }, [isVisible, isTyping]);

  // Determine if the animation should run
  const shouldRunAnimation = isVisible || animateOnRender;

  return (
    <div ref={componentRef} className="max-w-[400px]">
      {shouldRunAnimation && (
        <>
          <p className="text-sm font-medium text-zinc-200">User</p>
          <div className="mt-2 rounded-lg rounded-bl-none bg-[#414141] px-4 py-3 text-sm text-zinc-200">
            {isTyping ? <LoadingBubble /> : children}
          </div>
        </>
      )}
    </div>
  );
}

function LoadingBubble() {
  return (
    <div className="flex items-center py-1">
      <div className="bubble mx-0.5 h-1.5 w-1.5 rounded-full bg-gray-500"></div>
      <div className="bubble mx-0.5 h-1.5 w-1.5 rounded-full bg-gray-500"></div>
      <div className="bubble mx-0.5 h-1.5 w-1.5 rounded-full bg-gray-500"></div>
    </div>
  );
}
