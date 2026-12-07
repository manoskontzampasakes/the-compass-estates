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
        charcoal: "#171B21",
        ink: "#171B21",
        graphite: "#222831",
        brand: {
          DEFAULT: "#C92332",
          dark: "#A01C28",
          soft: "#F8E9EB",
        },
        /** @deprecated alias: prefer brand */
        gold: {
          DEFAULT: "#C92332",
          light: "#E0454C",
        },
        surface: "#F3F4F5",
        muted: "#77808C",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1180px",
        cinematic: "1320px",
      },
      boxShadow: {
        card: "0 12px 40px rgba(23, 27, 33, 0.08)",
        soft: "0 6px 20px rgba(23, 27, 33, 0.06)",
        nav: "0 8px 24px rgba(23, 27, 33, 0.18)",
      },
      borderRadius: {
        btn: "10px",
        card: "12px",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "line-grow": {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        "line-grow": "line-grow 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
} satisfies Config;
