/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ground: '#08080a',   // detector vacuum (neutral near-black)
        panel: '#0e1014',    // readout panel
        ink: '#eef1f5',
        gray: '#c6c6c5',     // the signature's own gray
        muted: '#8893a3',    // cool steel secondary
        ring: '#27394f',     // detector rings
        steel: '#5b7fb0',    // secondary track / blue
        cyan: '#5ad1ff',     // signal — primary tracks
        gold: '#ecc14a',     // signal — second track family
        energy: '#e5484d',   // calorimeter / present marker
        rule: 'rgba(170,196,228,0.12)',
        'rule-strong': 'rgba(170,196,228,0.22)',
      },
      fontFamily: {
        sans: ['var(--font-archivo)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}
