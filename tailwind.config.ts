import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./types/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--color-background) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        "surface-hover": "rgb(var(--color-surface-hover) / <alpha-value>)",
        foreground: "rgb(var(--color-foreground) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        "accent-foreground":
          "rgb(var(--color-accent-foreground) / <alpha-value>)",
        border: "rgb(var(--color-border) / <alpha-value>)",
        coral: "rgb(var(--color-coral) / <alpha-value>)",
        amber: "rgb(var(--color-amber) / <alpha-value>)",
        aqua: "rgb(var(--color-aqua) / <alpha-value>)",
        burgundy: "rgb(var(--color-burgundy) / <alpha-value>)",
        beige: "rgb(var(--color-beige) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        display: ["var(--font-outfit)"],
        serif: ["var(--font-serif)"],
      },
      fontWeight: {
        extralight: "200",
        light: "300",
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
        extrabold: "800",
      },
      fontSize: {
        display: ["clamp(3.1rem, 12vw, 9.5rem)", { lineHeight: "0.9" }],
        h1: ["clamp(2.75rem, 9vw, 7.5rem)", { lineHeight: "0.94" }],
        h2: ["clamp(2.15rem, 5vw, 4.75rem)", { lineHeight: "1" }],
        h3: ["clamp(1.55rem, 3vw, 2.65rem)", { lineHeight: "1.08" }],
        h4: ["clamp(1.2rem, 2vw, 1.7rem)", { lineHeight: "1.18" }],
        body: ["clamp(1rem, 1.1vw, 1.125rem)", { lineHeight: "1.8" }],
        small: ["0.8125rem", { lineHeight: "1.6" }],
      },
      spacing: {
        18: "4.5rem",
        30: "7.5rem",
        34: "8.5rem",
        38: "9.5rem",
      },
      borderRadius: {
        panel: "0.5rem",
        control: "0.375rem",
      },
      boxShadow: {
        glow: "0 0 32px rgb(var(--color-accent) / 0.24)",
        "glow-coral": "0 0 36px rgb(var(--color-coral) / 0.2)",
        inset: "inset 0 1px 0 rgba(255,255,255,0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
