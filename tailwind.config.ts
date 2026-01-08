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
        background: '#181A20',
        surface: '#1E2026',
        'surface-hover': '#2B3139',
        border: '#2B3139',
        primary: '#F0B90B',
        'primary-hover': '#FCD535',
        accent: '#00D4AA',
        'accent-hover': '#00F5C4',
        success: '#0ECB81',
        danger: '#F6465D',
        warning: '#FFA500',
        info: '#3B82F6',
        'text-primary': '#EAECEF',
        'text-secondary': '#848E9C',
        'text-tertiary': '#5E6673',
      },
    },
  },
  plugins: [],
}
export default config
