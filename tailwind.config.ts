import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#171A1D",
        ink: "#171A1D",
        ivory: "#E9E4DA",
        paper: "#F7F6F2",
        bronze: {
          DEFAULT: "#A58B68",
          deep: "#8C7456",
        },
        sage: "#777D70",
        stone: "#B8B5AE",
        muted: "#4A4F48",
        brand: {
          DEFAULT: "#A58B68",
          dark: "#8C7456",
          soft: "#E9E4DA",
        },
        surface: "#F7F6F2",
        graphite: "#24282d",
        night: {
          950: "#0A0F15",
          900: "#0E141B",
          850: "#121A23",
          800: "#16202B",
          700: "#1F2B38",
          600: "#2A3847",
        },
        gold: {
          DEFAULT: "#C9A675",
          light: "#E2C89F",
          deep: "#A8865A",
        },
        mist: "#ECE7DE",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        serif: ["var(--font-manrope)", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1440px",
      },
      borderRadius: {
        btn: "0.625rem",
        card: "1.25rem",
      },
      boxShadow: {
        soft: "0 18px 40px rgba(23, 26, 29, 0.08)",
        card: "0 18px 40px rgba(23, 26, 29, 0.12)",
        nav: "0 10px 30px rgba(23, 26, 29, 0.18)",
      },
      transitionDuration: {
        400: "400ms",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      letterSpacing: {
        brand: "0.22em",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down":
          "accordion-down 280ms cubic-bezier(0.16, 1, 0.3, 1)",
        "accordion-up": "accordion-up 220ms cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
} satisfies Config;
