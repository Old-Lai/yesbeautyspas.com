import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        foreground: "var(--foreground)",
        background: "var(--background)",
        primary: "rgba(var(--primary))",
        "primary-hover": "var(--primary-hover)",
        secondary: "var(--secondary)",
        "secondary-hover": "var(--secondary-hover)",
        border: "var(--border)",
        "border-hover": "var(--border-hover)",
        text: "var(--text)",
        "text-hover": "var(--text-hover)",
        "text-secondary": "var(--text-secondary)",
        "text-secondary-hover": "var(--text-secondary-hover)",
      },
    },
  },
  plugins: [],
};

export default config;
