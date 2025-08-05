import { defineConfig } from '@tailwindcss/vite'

export default defineConfig({
  content: [
    "./index.html", 
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        'dark-gray': '#0A0A0A',
        'medium-gray': '#1A1A1A', 
        'light-gray': '#2A2A2A',
        'border-gray': '#333333',
        'text-secondary': '#A1A1AA',
        'text-muted': '#6B7280',
        'code-background': '#1E1E1E',
      },
      fontFamily: {
        'mono': ['JetBrains Mono', 'monospace'],
        'sans': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backdropBlur: {
        '10': '10px',
        '12': '12px',
      },
    },
  },
})