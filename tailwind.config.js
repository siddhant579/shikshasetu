/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Crimson Pro'", "Georgia", "serif"],
        sans: ["'DM Sans'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        navy: "#0f2347",
        blue: { DEFAULT: "#1a365d", mid: "#2b6cb0", light: "#4299e1" },
        accent: "#f6ad55",
      },
    },
  },
  plugins: [],
};
