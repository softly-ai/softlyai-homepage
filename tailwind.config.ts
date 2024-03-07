/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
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
        sans: ["var(--font-geist-sans)"],
        mono: ["var(--font-geist-mono)"],
        kr: ["var(--font-kr)"],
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
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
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
