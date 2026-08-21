/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        brand: {
          DEFAULT: 'rgb(var(--theme-brand-500-rgb, 14 165 233) / <alpha-value>)',
          hover: 'rgb(var(--theme-brand-600-rgb, 2 132 199) / <alpha-value>)',
          light: 'rgb(var(--theme-brand-400-rgb, 56 189 248) / <alpha-value>)',
          fuchsia: 'rgb(var(--theme-secondary-rgb, 217 70 239) / <alpha-value>)',
          50: 'rgb(var(--theme-brand-50-rgb, 240 249 255) / <alpha-value>)',
          100: 'rgb(var(--theme-brand-100-rgb, 224 242 254) / <alpha-value>)',
          200: 'rgb(var(--theme-brand-200-rgb, 186 230 253) / <alpha-value>)',
          300: 'rgb(var(--theme-brand-300-rgb, 125 211 252) / <alpha-value>)',
          400: 'rgb(var(--theme-brand-400-rgb, 56 189 248) / <alpha-value>)',
          500: 'rgb(var(--theme-brand-500-rgb, 14 165 233) / <alpha-value>)',
          600: 'rgb(var(--theme-brand-600-rgb, 2 132 199) / <alpha-value>)',
          700: 'rgb(var(--theme-brand-700-rgb, 3 105 161) / <alpha-value>)',
          800: 'rgb(var(--theme-brand-800-rgb, 7 89 133) / <alpha-value>)',
          900: 'rgb(var(--theme-brand-900-rgb, 12 74 110) / <alpha-value>)',
          950: 'rgb(var(--theme-brand-950-rgb, 8 47 73) / <alpha-value>)',
        },
        cinema: {
          bg: '#050505',
          surface: '#101012',
          card: '#16161a',
          border: '#242429',
          hover: '#1e1e24',
          text: '#ffffff',
          muted: '#9ca3af',
          dim: '#6b7280',
        },
        kn: {
          bg: 'var(--kn-bg, #09090b)',
          surface: 'var(--kn-surface, #121215)',
          'surface-2': 'var(--kn-surface-2, #18181c)',
          text: 'var(--kn-text, #f4f4f5)',
          'text-soft': 'var(--kn-text-soft, #a1a1aa)',
          muted: 'var(--kn-muted, #71717a)',
          border: 'var(--kn-border, #27272a)',
        },
        accent: {
          50: 'rgb(var(--theme-brand-50-rgb, 240 249 255) / <alpha-value>)',
          100: 'rgb(var(--theme-brand-100-rgb, 224 242 254) / <alpha-value>)',
          200: 'rgb(var(--theme-brand-200-rgb, 186 230 253) / <alpha-value>)',
          300: 'rgb(var(--theme-brand-300-rgb, 125 211 252) / <alpha-value>)',
          400: 'rgb(var(--theme-brand-400-rgb, 56 189 248) / <alpha-value>)',
          500: 'rgb(var(--theme-brand-500-rgb, 14 165 233) / <alpha-value>)',
          600: 'rgb(var(--theme-brand-600-rgb, 2 132 199) / <alpha-value>)',
          700: 'rgb(var(--theme-brand-700-rgb, 3 105 161) / <alpha-value>)',
          800: 'rgb(var(--theme-brand-800-rgb, 7 89 133) / <alpha-value>)',
          900: 'rgb(var(--theme-brand-900-rgb, 12 74 110) / <alpha-value>)',
          950: 'rgb(var(--theme-brand-950-rgb, 8 47 73) / <alpha-value>)',
        }
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, var(--theme-brand-500, #0ea5e9), var(--theme-secondary, #d946ef))',
        'brand-gradient-soft': 'linear-gradient(135deg, rgb(var(--theme-brand-500-rgb, 14 165 233) / .18), rgb(var(--theme-secondary-rgb, 217 70 239) / .12))',
      },
      boxShadow: {
        'kn-glow': '0 0 20px rgb(var(--theme-brand-500-rgb, 14 165 233) / .25)',
        'kn-card': '0 12px 32px rgba(0, 0, 0, 0.35)',
        'cinema-card': '0 8px 24px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
}
