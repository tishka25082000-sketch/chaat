import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#020617",
        primary: "#22d3ee",
        success: "#34d399"
      },
      boxShadow: {
        neon: "0 0 40px rgba(34, 211, 238, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
