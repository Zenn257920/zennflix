import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { bg: "#0a0a0c", card: "#1a1a20", accent: "#e50914", gold: "#f5c518" } } },
  plugins: [],
};
export default config;
