import type { Config } from "tailwindcss";

// Every color points to a CSS variable defined in src/app/globals.css,
// so light and dark themes are switched in one place.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: token("bg"),
        surface: token("surface"),
        ink: token("ink"),
        muted: token("muted"),
        plum: token("plum"),
        rose: token("rose"),
        sage: token("sage"),
        steel: token("steel"),
        line: token("line"),
        blush: token("blush"),
        "on-plum": token("on-plum"),
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", '"Times New Roman"', "serif"],
        sans: ["var(--font-sans)", "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
      },
      maxWidth: { page: "76rem" },
      keyframes: {
        enter: { from: { opacity: "0.001", transform: "translateY(12px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: { enter: "enter .8s cubic-bezier(.2,.7,.2,1) both" },
    },
  },
  plugins: [],
};

export default config;
