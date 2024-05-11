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
    extend: {
      fontFamily: {
        pretendard: ["var(--font-pretendard)"],
      },
      fontSize: {
        headline1: ["3.75rem", { lineHeight: "3.75rem" }],
        headline2: ["2.5rem", { lineHeight: "2.5rem" }],
        headline3: ["2.125rem", { lineHeight: "2.5rem" }],
        headline4: ["1.875rem", { lineHeight: "2.25rem" }],
        headline5: ["1.75rem", { lineHeight: "2.125rem" }],
        "2xl": ["1.5rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xs": ["0.625rem", { lineHeight: "0.875rem" }],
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
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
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
