import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#123B70",
          dark: "#0B264A",
          light: "#1C5196",
        },
        royal: {
          DEFAULT: "#2563EB",
          dark: "#1D4ED8",
        },
        golden: {
          DEFAULT: "#D9A441",
          light: "#F3D37A",
          dark: "#B88424",
        },
        lavender: {
          DEFAULT: "#F5F1FF",
          soft: "#FAF8FF",
        },
        purpleGrad: {
          start: "#7650D8",
          end: "#4778D8",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "var(--font-bengali)", "sans-serif"],
        bengali: ["var(--font-bengali)", "var(--font-poppins)", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -10px rgba(18, 59, 112, 0.12)",
        "card-hover": "0 20px 40px -12px rgba(118, 80, 216, 0.22)",
        "glow-purple": "0 12px 32px -8px rgba(118, 80, 216, 0.35)",
      },
      backgroundImage: {
        "purple-gradient": "linear-gradient(135deg, #7650D8 0%, #4778D8 100%)",
        "navy-gradient": "linear-gradient(135deg, #0D2B54 0%, #123B70 60%, #1B4E91 100%)",
        "footer-gradient": "linear-gradient(180deg, #2B1858 0%, #170F38 55%, #0F1738 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
