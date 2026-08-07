import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        moss: "#4f46e5",
        mist: "#eef2ff",
        paper: "#ffffff",
        line: "#e2e8f0",
        soft: "#f8fafc",
        mint: "#14b8a6",
        violet: "#7c3aed",
      },
      boxShadow: {
        soft: "0 18px 50px rgba(79, 70, 229, 0.10)",
        card: "0 14px 35px rgba(15, 23, 42, 0.07)",
      },
    },
  },
  plugins: [],
};

export default config;
