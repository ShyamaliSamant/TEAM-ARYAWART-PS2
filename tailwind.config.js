module.exports = {
  content: ["./App.js", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "neon-green": "#00ff88",
        "neon-yellow": "#ffdd00",
        "neon-red": "#ff3366",
        "neon-blue": "#00d4ff",
        "neon-purple": "#bf00ff",
        "surface-900": "#080c14",
        "surface-800": "#0d1424",
        "surface-700": "#111a2e",
        "surface-600": "#162040",
        "surface-500": "#1e2d52",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
