import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      colors: {
        background: "#0D1117",
        foreground: "#F5F0E8",
        gold: "#F5A623",
        orange: "#E8712A",
        muted: "#6B7280",
      },
    },
  },
  plugins: [],
}

export default config
