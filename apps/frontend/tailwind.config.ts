import type { Config } from "tailwindcss";

/**
 * NCA Brand System & Theme Configuration
 * 1. Red: Primary brand CTA, active states, and hot badges (#D92323)
 * 2. Canvas & Black: Deep midnight canvas (#060913) & dark surfaces (#0D1322, #111111)
 * 3. Blue: Interactive trust accents and secondary badges (#1D4ED8)
 * 4. White & Slate: High-contrast typography & subtle borders
 */
const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        nca: {
          red: "#D92323",
          "red-dark": "#B91C1C",
          "red-glow": "rgba(217, 35, 35, 0.25)",
          black: "#111111",
          canvas: "#070C18", // Seamless dark canvas for header, hero, and layout
          card: "#0D1322",
          surface: "#111A2E",
          line: "#1E293B",
          blue: "#1D4ED8",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        "glow-red": "0 0 35px -8px rgba(217, 35, 35, 0.45)",
        "glow-blue": "0 0 35px -8px rgba(29, 78, 216, 0.35)",
        "card-dark": "0 10px 30px -10px rgba(0, 0, 0, 0.8)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;