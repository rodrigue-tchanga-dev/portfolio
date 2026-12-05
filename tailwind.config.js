/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        // Page d'accueil (le blog et le CV gardent Inter)
        display: ['"Courier Prime"', '"Courier New"', 'Courier', 'monospace'],
        body: ['Newsreader', 'Georgia', 'serif'],
      },
      colors: {
        // Palette forêt & cuivre, épurée : fond presque blanc, teintes claires à peine perceptibles,
        // couleur réservée aux détails. Contrastes texte >= 4.5:1.
        // Noms conservés : steel = vert forêt, olive = bleu pétrole, graphite = sable/brun, brass = cuivre
        paper: { DEFAULT: '#faf9f6', deep: '#f1eee8' },
        ink: { DEFAULT: '#15241e', soft: '#2f3a35' },
        accent: { DEFAULT: '#a14b26', light: '#e8b394' },
        steel: { light: '#eef2ef', DEFAULT: '#4f6b5e', dark: '#1f3a30' },
        olive: { light: '#edf1f2', DEFAULT: '#46666b', dark: '#24414a' },
        graphite: { light: '#f3efe8', DEFAULT: '#6b5c48', dark: '#4a3f33' },
        brass: { light: '#f6ece5', DEFAULT: '#985330' },
      },
    },
  },
  plugins: [],
}
