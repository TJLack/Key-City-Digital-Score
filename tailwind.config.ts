import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Blues, Blacks & Golds — Key City Digital brand palette
        background: "#080b12",
        card: "#0e1422",
        border: "#182035",
        primary: {
          DEFAULT: "#1a6cf6",     // bright blue
          hover: "#1450c8",       // deeper blue
          foreground: "#f0f4ff",
        },
        gold: {
          DEFAULT: "#e8a020",     // gold primary
          light: "#f5c442",       // lighter gold
          dark: "#c47d10",        // deeper gold
          foreground: "#080b12",
        },
        success: "#10b981",
        warning: "#f59e0b",
        danger: "#ef4444",
        text: {
          primary: "#f0f4ff",
          muted: "#8899bb",
        },
        foreground: "#f0f4ff",
        muted: {
          DEFAULT: "#182035",
          foreground: "#8899bb",
        },
        accent: {
          DEFAULT: "#e8a020",     // gold accent
          foreground: "#080b12",
        },
        destructive: {
          DEFAULT: "#ef4444",
          foreground: "#f0f4ff",
        },
        input: "#182035",
        ring: "#1a6cf6",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-gradient": "linear-gradient(135deg, #080b12 0%, #0d1528 50%, #080b12 100%)",
        "card-gradient": "linear-gradient(135deg, #0e1422 0%, #121a30 100%)",
        "accent-gradient": "linear-gradient(135deg, #1a6cf6 0%, #1450c8 100%)",
        "gold-gradient": "linear-gradient(135deg, #e8a020 0%, #f5c442 100%)",
      },
      boxShadow: {
        // Blue glows
        glow: "0 0 20px rgba(26, 108, 246, 0.35)",
        "glow-lg": "0 0 40px rgba(26, 108, 246, 0.45)",
        // Gold glows
        "glow-gold": "0 0 20px rgba(232, 160, 32, 0.35)",
        "glow-gold-lg": "0 0 40px rgba(232, 160, 32, 0.45)",
        // Status glows
        "glow-success": "0 0 20px rgba(16, 185, 129, 0.3)",
        "glow-warning": "0 0 20px rgba(245, 158, 11, 0.3)",
        "glow-danger": "0 0 20px rgba(239, 68, 68, 0.3)",
        card: "0 4px 24px rgba(0, 0, 0, 0.5)",
        "card-hover": "0 8px 32px rgba(0, 0, 0, 0.7)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-in": "slideIn 0.4s ease-out",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
        "glow-pulse-gold": "glowPulseGold 2s ease-in-out infinite",
        "spin-slow": "spin 3s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(26, 108, 246, 0.35)" },
          "50%": { boxShadow: "0 0 40px rgba(26, 108, 246, 0.6)" },
        },
        glowPulseGold: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(232, 160, 32, 0.35)" },
          "50%": { boxShadow: "0 0 40px rgba(232, 160, 32, 0.6)" },
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};

export default config;
