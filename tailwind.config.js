/** Pajo's Pantry — colours sampled from the logo (profile.jpg) and the banner (cover.jpg). */
module.exports = {
  content: ['./*.html', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        // board: the charcoal ground of the logo (#333230, 96% of profile.jpg) — the chalkboard
        board: { DEFAULT: '#333230', deep: '#2A2927', line: '#4A4845' },
        // chalk: the white line-drawn icons and lettering in the logo, warmed a touch
        chalk: { DEFAULT: '#F3F0EC', dim: '#ABA8A3' },        // dim = banner grey #989898 / #c8c8c9
        // action: the hot pink of "The Sandwich Bar at Camp du Roi" script on the banner. Calls, orders, links only.
        action: { DEFAULT: '#D10065', bright: '#E8006F', deep: '#A8004F' },
        // highlight: the softer anti-aliased pink of the same script (#e987b7) — illustration fills, ham, notes
        highlight: '#E987B7',
        // surface: paper sections, tinted toward the logo charcoal's warm grey
        surface: { DEFAULT: '#F6F4F1', alt: '#ECE8E3', line: '#D9D4CD' },
        // ink: text on paper, a deeper version of the logo charcoal
        ink: { DEFAULT: '#2B2A28', soft: '#5C5954' },
      },
      fontFamily: {
        // Hand-drawn condensed capitals, close to the logo's lettering and to a chalk menu board
        display: ['"Londrina Solid"', 'Impact', 'sans-serif'],
        sans: ['"Albert Sans Variable"', 'system-ui', 'sans-serif'],
        // The banner's brush script, used only for short handwritten notes
        script: ['"Kaushan Script"', 'cursive'],
      },
    },
  },
  plugins: [],
};
