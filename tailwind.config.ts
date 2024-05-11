/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["selector"], // https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        desktop: "1040px",
      },
    },
    extend: {
      fontFamily: {
        pretendard: ["var(--font-pretendard)"],
      },
      fontSize: {
        "1": ["12px", { lineHeight: "16px" }],
        "2": ["14px", { lineHeight: "20px" }],
        "3": ["16px", { lineHeight: "24px" }],
        "4": ["18px", { lineHeight: "26px", letterSpacing: "-0.04px" }],
        "5": ["20px", { lineHeight: "28px", letterSpacing: "-0.08px" }],
        "6": ["24px", { lineHeight: "30px", letterSpacing: "-0.1px" }],
        "7": ["28px", { lineHeight: "36px", letterSpacing: "-0.12px" }],
        "8": ["34px", { lineHeight: "40px", letterSpacing: "-0.16px" }],
        "9": ["60px", { lineHeight: "60px", letterSpacing: "-0.4px" }],
      },
      screens: {
        tablet: "834px",
        desktop: "1280px",
      },
      colors: {
        primary: {
          DEFAULT: "hsl(var(--primary-500))",
          dark: "hsl(var(--primary-500))",
          foreground: "hsl(var(--secondary-950))",
          "foreground-dark": "hsl(var(--secondary-950))",
          50: "hsl(var(--primary-50))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary-900))",
          dark: "hsl(var(--secondary-900))",
          foreground: "hsl(var(--secondary-50))",
          "foreground-dark": "hsl(var(--etc-gray-11))",
        },
        border: {
          DEFAULT: "hsl(var(--gray-6))",
          dark: "hsl(var(--etc-gray-11))",
        },
        input: {
          DEFAULT: "hsl(var(--gray-1))",
          dark: "hsl(var(--etc-gray-12))",
          foreground: "hsl(var(--gray-9))",
          "foreground-dark": "hsl(var(--gray-11))",
        },
        background: {
          DEFAULT: "hsl(var(--brown-50))",
          dark: "hsl(var(--brown-50))",
        },
        foreground: {
          DEFAULT: "hsl(var(--secondary-950))",
          dark: "hsl(var(--secondary-950))",
        },
        muted: {
          DEFAULT: "hsl(var(--etc-secondary-100))",
          dark: "hsl(var(--etc-secondary-100))",
          foreground: "hsl(var(--secondary-800))",
          "foreground-dark": "hsl(var(--secondary-800))",
        },
      },
      spacing: {
        "1": "4px",
        "2": "8px",
        "3": "12px",
        "4": "16px",
        "5": "24px",
        "6": "32px",
        "7": "40px",
        "8": "48px",
        "9": "60px",
        "10": "72px",
        "11": "80px",
        "12": "88px",
        "13": "120px",
      },
      lineHeight: {
        "1": "16px",
        "2": "20px",
        "3": "24px",
        "4": "26px",
        "5": "28px",
        "6": "30px",
        "7": "36px",
        "8": "40px",
        "9": "60px",
      },
      borderRadius: {
        "1": "3px",
        "2": "4px",
        "3": "6px",
        "4": "8px",
        "5": "12px",
        "6": "16px",
        full: "10000px",
      },
      keyframes: {
        "infinite-x-scroll": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(calc(-112px*60))" },
        },
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
      },
      animation: {
        "infinite-x-scroll": "infinite-x-scroll 120s linear infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      backgroundImage: {
        "homepage-hero": "url('/images/homepage-hero.png')",
        ailookup: "url('/images/ailookup.png')",
        aichat: "url('/images/aichat.png')",
        "use-case-crm": "url('/images/use-case-crm.png')",
        "use-case-demo": "url('/images/use-case-demo.png')",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
