import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { keyframes: { marquee: { "0%": { transform: "translateX(100%)" }, "100%": { transform: "translateX(-100%)" } } }, animation: { marquee: "marquee 20s linear infinite" } } },
  plugins: [],
} satisfies Config;
