import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        paper: "#f4f2ed",
        muted: "#77746d",
        line: "rgba(17, 17, 17, 0.16)",
        accent: "#e30613",
        soft: "#e9e4da",
      },
      fontFamily: {
        sans: ["var(--font-body)", "Arial", "Helvetica", "sans-serif"],
        display: ["var(--font-display)", "var(--font-body)", "sans-serif"],
      },
      maxWidth: {
        site: "1440px",
      },
      screens: {
        max900: { max: "900px" },
        max560: { max: "560px" },
      },
    },
  },
  plugins: [],
} satisfies Config;
