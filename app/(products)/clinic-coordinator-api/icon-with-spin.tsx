import { cn } from "@/lib/utils";

interface IconWithSpinProps extends React.HTMLAttributes<HTMLDivElement> {}

export function IconWithSpin({ children, className }: IconWithSpinProps) {
  return (
    <div
      className={cn(
        "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[hsla(0,0%,100%,.24)] bg-background",
        className,
      )}
    >
      <div className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-2  border-[hsla(0,0%,100%,.14)] md:h-14 md:w-14">
        <div className="absolute h-full w-full bg-[#0a0a0a]/[0.5]"></div>
        <span className="relative z-40">{children}</span>
      </div>
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        className="absolute inset-0 h-10 w-10 animate-spin md:h-14 md:w-14"
        xmlns="http://www.w3.org/2000/svg"
        style={{ animationDuration: "3000ms" }}
      >
        <path
          d="M59.934 17.3986C60.169 17.2758 60.2602 16.9856 60.1339 16.7525C57.3457 11.608 53.1986 7.32344 48.1407 4.36888C43.0828 1.41433 37.3137 -0.0937062 31.4631 0.00450389C31.198 0.00895321 30.99 0.230954 30.9984 0.495917C31.0068 0.76088 31.2285 0.968456 31.4936 0.96413C37.1638 0.871578 42.7545 2.33432 47.6565 5.19782C52.5585 8.06132 56.5786 12.2127 59.283 17.1973C59.4094 17.4303 59.6991 17.5214 59.934 17.3986Z"
          fill="url(#paint0_linear_295_3336)"
        ></path>
        <path
          d="M0.728977 35.9539C0.465974 35.9872 0.279361 36.2275 0.316556 36.4899C1.13755 42.2835 3.53209 47.7445 7.24366 52.2762C10.9552 56.8078 15.8374 60.2314 21.3557 62.1778C21.6057 62.266 21.878 62.1303 21.9624 61.879C22.0468 61.6278 21.9114 61.356 21.6614 61.2677C16.3143 59.3788 11.5835 56.0599 7.98635 51.6679C4.38917 47.2759 2.06735 41.984 1.26908 36.3695C1.23176 36.107 0.991979 35.9207 0.728977 35.9539Z"
          fill="url(#paint1_linear_295_3336)"
        ></path>
        <defs>
          <linearGradient
            id="paint0_linear_295_3336"
            x1="61.5"
            y1="24.5"
            x2="31.8785"
            y2="25.4481"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#e8ff4f"></stop>
            <stop offset="1" stop-color="#e8ff4f" stop-opacity="0"></stop>
          </linearGradient>
          <linearGradient
            id="paint1_linear_295_3336"
            x1="-1"
            y1="27"
            x2="35"
            y2="64"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#e8ff4f"></stop>
            <stop offset="1" stop-color="#e8ff4f" stop-opacity="0"></stop>
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
