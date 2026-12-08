import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        /* Palette in stile Vercel/Geist: nero, grigi neutri, bordi al 10%. */
        ink: {
          DEFAULT: "#000000",
          100: "#0A0A0A",
          200: "#111111",
          300: "#1A1A1A",
        },
        fg: {
          DEFAULT: "#EDEDED",
          muted: "#A1A1A1",
          subtle: "#707070",
        },
        line: "rgba(255,255,255,0.10)",
        "line-strong": "rgba(255,255,255,0.18)",
        state: {
          live: "#45DE7A",
          beta: "#52A8FF",
          building: "#FFB224",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
