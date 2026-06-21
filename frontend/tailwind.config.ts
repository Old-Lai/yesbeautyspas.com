import type { Config } from "tailwindcss";

// Tailwind v4: all design tokens live in src/index.css under @theme.
// This file is kept for darkMode and content config only.
const config: Config = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
};

export default config;
