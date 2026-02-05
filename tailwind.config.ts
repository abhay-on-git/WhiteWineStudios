import type { Config } from "tailwindcss";
import scrollbarHide from "tailwind-scrollbar-hide";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      zIndex: {
        // Custom z-index values
        "999": "999",
      },
      fontFamily: {
        greatVibes: ['"Great Vibes"', "cursive"],
        scotchDisplayRoman: ["Scotch Display Roman", "serif"],
        scotchDisplay: ["Scotch Display", "serif"],
      },
      colors: {
        background: "#f2f0fc",
        foreground: "var(--foreground)",
      },
      screens: {
        "mobile-sm": "320px",
        "mobile-md": "375px",
        "mobile-lg": "425px",
      },
    },
  },
  plugins: [scrollbarHide],
} satisfies Config;
