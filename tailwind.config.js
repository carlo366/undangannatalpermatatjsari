/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        parchment: "#FBF6EB",
        parchmentDeep: "#F0E5D0",
        parchmentDark: "#DCCBA8",
        navy: "#183153",
        navyDark: "#10233E",
        gold: "#B88D3F",
        goldLight: "#E7CC88",
        goldDim: "#9E762F",
        crimson: "#8C2F39",
        crimsonLight: "#B52828",
        pine: "#17533D",
        pineLight: "#2D6A4D",
        teal: "#167C78",
        mint: "#CCE8D9",
        berry: "#8F3152",
        rose: "#F3DBE1",
        lavender: "#E3DCF4",
        snowWhite: "#FFFDF8",
        inkNavy: "#10233E",
      },
      fontFamily: {
        display: ["'Cinzel'", "'Playfair Display'", "serif"],
        script: ["'Great Vibes'", "'Dancing Script'", "cursive"],
        body: ["'Crimson Text'", "Georgia", "serif"],
        sans: ["'Inter'", "sans-serif"],
      },
      backgroundImage: {
        'gold-shimmer': 'linear-gradient(135deg, #C9A84C 0%, #E8C97A 40%, #C9A84C 60%, #A8882E 100%)',
        'parchment-texture': "radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(139,26,26,0.05) 0%, transparent 50%)",
      },
    },
  },
  plugins: [],
}
