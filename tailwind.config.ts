import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {
    colors: { ink: "#10213F", green: "#12B981", mint: "#E9FBF4", muted: "#65738B" },
    boxShadow: { soft: "0 12px 40px rgba(16,33,63,.07)" }
  }},
  plugins: []
};
export default config;
