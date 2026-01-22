import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        primary: "#2563eb",
        warning: "#f59e0b",
        critical: "#ef4444",
        success: "#16a34a"
      }
    }
  },
  plugins: []
};

export default config;
