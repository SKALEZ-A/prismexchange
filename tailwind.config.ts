import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B0E11',
        surface: '#1E2329',
        'surface-hover': '#2B3139',
        border: '#2B3139',
        primary: '#FCD535',
        'primary-hover': '#F0B90B',
        success: '#0ECB81',
        danger: '#F6465D',
        'text-primary': '#EAECEF',
        'text-secondary': '#848E9C',
        'text-tertiary': '#5E6673',
      },
    },
  },
  plugins: [],
}
export default config
