import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#060913",
        midnight: "#0D1528",
        ivory: "#F5F0E6",
        cyanGlow: "#22D3EE",
        emeraldGlow: "#10B981",
        amberGold: "#F59E0B",
        bg: {
          primary: "#060913",
          secondary: "#0D1528",
          elevated: "#131F3A",
          card: "#0D1528",
          cardHover: "#162442",
          ivory: "#F5F0E6",
          dark: "#060913",
          darkElevated: "#0D1528",
        },
        text: {
          primary: "#F5F0E6",
          secondary: "#CBD5E1",
          muted: "#94A3B8",
          ink: "#0F172A",
          inkMuted: "#475569",
          light: "#F5F0E6",
          lightMuted: "#94A3B8",
        },
        accent: {
          cyan: "#22D3EE",
          emerald: "#10B981",
          amber: "#F59E0B",
          champagne: "#F59E0B",
          champagneHover: "#D97706",
          taupe: "#94A3B8",
        },
        border: {
          DEFAULT: "rgba(34, 211, 238, 0.16)",
          subtle: "rgba(245, 240, 230, 0.08)",
          hover: "rgba(34, 211, 238, 0.40)",
          dark: "rgba(245, 240, 230, 0.12)",
          darkHover: "rgba(34, 211, 238, 0.35)",
          accent: "rgba(245, 158, 11, 0.45)",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Manrope", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "'Instrument Serif'", "Georgia", "serif"],
        sans: ["var(--font-body)", "'DM Sans'", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "'IBM Plex Mono'", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.02em",
        tight: "-0.01em",
        editorial: "0.04em",
        label: "0.08em",
        widest: "0.15em",
      },
      lineHeight: {
        editorial: "1.12",
        tightest: "0.88",
        relaxed: "1.65",
      },
      maxWidth: {
        content: "1280px",
        narrow: "960px",
        prose: "720px",
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(0, 0, 0, 0.4)",
        card: "0 8px 32px -4px rgba(2, 6, 23, 0.7)",
        cardHover: "0 16px 48px -6px rgba(34, 211, 238, 0.18)",
        cyanGlow: "0 0 28px rgba(34, 211, 238, 0.28)",
        amberGlow: "0 0 28px rgba(245, 158, 11, 0.25)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-up": "fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "pulse-fast": "pulse 1.8s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "shimmer": "shimmer 2.5s infinite linear",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
