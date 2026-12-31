/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    // Blog post HTML strings (callout boxes, galleries) live in lib/blogPosts.js
    './lib/**/*.{js,jsx}',
  ],
  theme: {
    borderRadius: { none: '0', sm: '0', DEFAULT: '0', md: '0', lg: '0', xl: '0', '2xl': '0', '3xl': '0', full: '9999px' },
    extend: {
      // LOOK (Dec 2026): the page is now white, with deep navy
      // and the logo green. To restyle every page at once without touching any
      // page text, the colour NAMES the pages already use were kept and their
      // VALUES changed here: "slate" is now the paper/panel family, "amber" the
      // green, "gray" the body text. The actual values are CSS variables in
      // app/globals.css (:root = light page, .on-ink = navy band), so a navy
      // band only needs the class "on-ink". To go back to the old dark look,
      // restore this file, app/globals.css and the font lines in app/layout.js.
      fontFamily: {
        display: ['var(--font-display)', 'Barlow Condensed', 'Arial Narrow', 'sans-serif'],
        body: ['var(--font-body)', 'Barlow', 'sans-serif'],
      },
      colors: {
        ink: 'rgb(var(--ink) / <alpha-value>)',
        paper: '#ffffff',
        veil: 'rgb(var(--veil) / <alpha-value>)',
        slate: { 950: 'rgb(var(--slate-950) / <alpha-value>)', 900: 'rgb(var(--slate-900) / <alpha-value>)', 850: 'rgb(var(--slate-850) / <alpha-value>)', 800: 'rgb(var(--slate-800) / <alpha-value>)', 700: 'rgb(var(--slate-700) / <alpha-value>)', 600: 'rgb(var(--slate-600) / <alpha-value>)', 500: 'rgb(var(--slate-500) / <alpha-value>)', 400: 'rgb(var(--slate-400) / <alpha-value>)', 300: 'rgb(var(--slate-300) / <alpha-value>)', 200: 'rgb(var(--slate-200) / <alpha-value>)', 100: 'rgb(var(--slate-100) / <alpha-value>)' },
        gray: { 100: 'rgb(var(--gray-100) / <alpha-value>)', 200: 'rgb(var(--gray-200) / <alpha-value>)', 300: 'rgb(var(--gray-300) / <alpha-value>)', 400: 'rgb(var(--gray-400) / <alpha-value>)', 500: 'rgb(var(--gray-500) / <alpha-value>)', 600: 'rgb(var(--gray-600) / <alpha-value>)' },
        amber: { 300: 'rgb(var(--amber-300) / <alpha-value>)', 400: 'rgb(var(--amber-400) / <alpha-value>)', 500: 'rgb(var(--amber-500) / <alpha-value>)', 600: 'rgb(var(--amber-600) / <alpha-value>)', 700: 'rgb(var(--amber-700) / <alpha-value>)' },
      },
      textColor: {
        white: 'rgb(var(--text-strong) / <alpha-value>)',
        slate: { 950: 'rgb(var(--tslate-950) / <alpha-value>)', 900: 'rgb(var(--tslate-900) / <alpha-value>)', 850: 'rgb(var(--tslate-850) / <alpha-value>)', 800: 'rgb(var(--tslate-800) / <alpha-value>)', 700: 'rgb(var(--tslate-700) / <alpha-value>)', 600: 'rgb(var(--tslate-600) / <alpha-value>)' },
        amber: { 300: 'rgb(var(--tamber-300) / <alpha-value>)', 400: 'rgb(var(--tamber-400) / <alpha-value>)', 500: 'rgb(var(--tamber-500) / <alpha-value>)', 600: 'rgb(var(--tamber-600) / <alpha-value>)', 700: 'rgb(var(--tamber-700) / <alpha-value>)' },
        emerald: { 200: 'rgb(var(--temerald-200) / <alpha-value>)', 300: 'rgb(var(--temerald-300) / <alpha-value>)', 400: 'rgb(var(--temerald-400) / <alpha-value>)' },
        red: { 100: 'rgb(var(--tred-100) / <alpha-value>)', 200: 'rgb(var(--tred-200) / <alpha-value>)', 300: 'rgb(var(--tred-300) / <alpha-value>)', 400: 'rgb(var(--tred-400) / <alpha-value>)' },
        green: { 400: 'rgb(var(--tgreen-400) / <alpha-value>)' },
        rose: { 200: 'rgb(var(--tred-200) / <alpha-value>)', 300: 'rgb(var(--tred-300) / <alpha-value>)', 400: 'rgb(var(--tred-400) / <alpha-value>)' },
        yellow: { 300: 'rgb(var(--tamber-600) / <alpha-value>)' },
        blue: { 400: 'rgb(var(--slate-400) / <alpha-value>)' },
      },
      borderColor: {
        slate: { 900: 'rgb(var(--bslate-900) / <alpha-value>)', 800: 'rgb(var(--bslate-800) / <alpha-value>)', 700: 'rgb(var(--bslate-700) / <alpha-value>)', 600: 'rgb(var(--bslate-600) / <alpha-value>)' },
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
