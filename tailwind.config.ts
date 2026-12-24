import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        page: "var(--page)",
        ink: "var(--ink)",
        soft: "var(--soft)",
        line: "var(--line)",
        sign: { DEFAULT: "var(--sign)", ink: "var(--sign-ink)" },
        stage: {
          DEFAULT: "var(--stage)",
          ink: "var(--stage-ink)",
          text: "var(--stage-text)",
          soft: "var(--stage-soft)",
          line: "var(--stage-line)",
          hover: "var(--stage-hover)",
        },
        board: {
          DEFAULT: "var(--board)",
          ink: "var(--board-ink)",
          soft: "var(--board-soft)",
          line: "var(--board-line)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-latin)", "var(--font-devanagari)", "system-ui", "sans-serif"],
      },
    },
  },
}

export default config
