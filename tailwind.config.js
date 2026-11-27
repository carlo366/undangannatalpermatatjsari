/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Palet langsung dari undangan fisik
        parchment: "#F5EDD6",    // krem perkamen utama
        parchmentDeep: "#EDE0C0", // krem lebih dalam untuk section alt
        parchmentDark: "#E0D0A8", // border/divider
        navy: "#1B3A6B",         // navy biru tua — undangan
        navyDark: "#0F2347",     // navy lebih gelap
        gold: "#C9A84C",         // emas dari ornamen
        goldLight: "#E8C97A",    // emas terang
        goldDim: "#A8882E",      // emas redup
        crimson: "#8B1A1A",      // merah garnet — pita, ornamen
        crimsonLight: "#B52828",
        pine: "#1E3D2A",         // hijau pinus pohon natal
        pineLight: "#2D5A3D",
        snowWhite: "#FEFDF8",    // putih salju
        inkNavy: "#0D1F3C",      // teks utama navy gelap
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
