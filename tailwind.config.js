/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#060606",
        surface: "#0D0D0D",
        surface2: "#0A0A0A",
        border: "#1E1E1E",
        borderwarm: "#2A2000",
        gold: "#C9A227",
        golddim: "#8B6914",
        goldsoft: "#8B7A3D",
        goldglow: "rgba(201,162,39,0.15)",
        textprimary: "#F0F0F0",
        textmuted: "#555555",
        textfaint: "#4A4A4A",
        success: "#6A9A20",
        successbg: "#0F1A05",
        successborder: "#1F3A0A",
        errorbg: "#1A0606",
      },
      fontFamily: {
        display: ['"DM Serif Display"', "serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
        fa: ['"Vazirmatn"', "system-ui", "sans-serif"],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        goldglow: "0 0 40px rgba(201,162,39,0.18)",
        goldglowsoft: "0 0 24px rgba(201,162,39,0.12)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
        wave: {
          "0%,100%": { transform: "scaleY(0.4)" },
          "50%": { transform: "scaleY(1)" },
        },
        fadein: {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        shimmer: "shimmer 4s linear infinite",
        float: "float 5s ease-in-out infinite",
        wave: "wave 0.9s ease-in-out infinite",
        fadein: "fadein 240ms ease-out",
      },
    },
  },
  plugins: [],
};
