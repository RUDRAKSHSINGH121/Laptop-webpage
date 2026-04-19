import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#060816",
        surface: "#0f1631",
        accent: "#53b7ff",
        violet: "#8d4dff",
        cyan: "#64f6ff"
      },
      boxShadow: {
        neon: "0 0 0 1px rgba(120,130,255,0.2), 0 24px 60px rgba(16, 24, 64, 0.45)",
        panel: "0 30px 80px rgba(0, 0, 0, 0.45)"
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at 20% 20%, rgba(83,183,255,0.22), transparent 32%), radial-gradient(circle at 80% 0%, rgba(141,77,255,0.26), transparent 28%), linear-gradient(180deg, rgba(8,11,27,0.98), rgba(6,8,22,1))"
      },
      fontFamily: {
        sans: ["'SF Pro Display'", "'Segoe UI'", "system-ui", "sans-serif"],
        display: ["'SF Pro Display'", "'Segoe UI'", "system-ui", "sans-serif"]
      },
      animation: {
        "slow-spin": "slow-spin 16s linear infinite",
        float: "float 6s ease-in-out infinite"
      },
      keyframes: {
        "slow-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
