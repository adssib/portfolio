import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: token("bg"),
        surface: token("surface"),
        ink: token("ink"),
        soft: token("soft"),
        muted: token("muted"),
        accent: token("accent"),
        "on-accent": token("on-accent"),
        green: token("green"),
        line: token("line"),
      },
      fontFamily: {
        serif: ['"Source Serif 4 Variable"', "ui-serif", "Georgia", "serif"],
        sans: ['"Source Sans 3 Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        // 800px of content plus the 20px gutters
        page: "52.5rem",
      },
    },
  },
  plugins: [typography],
};
export default config;
