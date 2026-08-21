const hexToRgb = (hex) => {
  const value = hex.replace('#', '')
  return `${parseInt(value.slice(0, 2), 16)} ${parseInt(value.slice(2, 4), 16)} ${parseInt(value.slice(4, 6), 16)}`
}

export const themes = {
  violet: {
    id: 'violet',
    name: 'Cyber Violet',
    primary: '#8b5cf6',
    secondary: '#d946ef',
    brandHex: '#8b5cf6',
    secondaryHex: '#d946ef',
    brandRgb: '139 92 246',
    secondaryRgb: '217 70 239',
    scale: ['#f5f3ff','#ede9fe','#ddd6fe','#c4b5fd','#a78bfa','#8b5cf6','#7c3aed','#6d28d9','#5b21b6','#4c1d95','#2e1065']
  },
  ocean: {
    id: 'ocean',
    name: 'Ocean Cyan',
    primary: '#0ea5e9',
    secondary: '#2563eb',
    brandHex: '#0ea5e9',
    secondaryHex: '#2563eb',
    brandRgb: '14 165 233',
    secondaryRgb: '37 99 235',
    scale: ['#f0f9ff','#e0f2fe','#bae6fd','#7dd3fc','#38bdf8','#0ea5e9','#0284c7','#0369a1','#075985','#0c4a6e','#082f49']
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald Matrix',
    primary: '#10b981',
    secondary: '#14b8a6',
    brandHex: '#10b981',
    secondaryHex: '#14b8a6',
    brandRgb: '16 185 129',
    secondaryRgb: '20 184 166',
    scale: ['#ecfdf5','#d1fae5','#a7f3d0','#6ee7b7','#34d399','#10b981','#059669','#047857','#065f46','#064e3b','#022c22']
  },
  sunset: {
    id: 'sunset',
    name: 'Sunset Orange',
    primary: '#f97316',
    secondary: '#ec4899',
    brandHex: '#f97316',
    secondaryHex: '#ec4899',
    brandRgb: '249 115 22',
    secondaryRgb: '236 72 153',
    scale: ['#fff7ed','#ffedd5','#fed7aa','#fdba74','#fb923c','#f97316','#ea580c','#c2410c','#9a3412','#7c2d12','#431407']
  },
  rose: {
    id: 'rose',
    name: 'Crimson Rose',
    primary: '#f43f5e',
    secondary: '#a855f7',
    brandHex: '#f43f5e',
    secondaryHex: '#a855f7',
    brandRgb: '244 63 94',
    secondaryRgb: '168 85 247',
    scale: ['#fff1f2','#ffe4e6','#fecdd3','#fda4af','#fb7185','#f43f5e','#e11d48','#be123c','#9f1239','#881337','#4c0519']
  },
  indigo: {
    id: 'indigo',
    name: 'Neon Indigo',
    primary: '#6366f1',
    secondary: '#06b6d4',
    brandHex: '#6366f1',
    secondaryHex: '#06b6d4',
    brandRgb: '99 102 241',
    secondaryRgb: '6 182 212',
    scale: ['#eef2ff','#e0e7ff','#c7d2fe','#a5b4fc','#818cf8','#6366f1','#4f46e5','#4338ca','#3730a3','#312e81','#1e1b4b']
  }
}

export function applyTheme(themeKey) {
  const theme = themes[themeKey] || themes.violet
  const root = typeof document !== 'undefined' ? document.documentElement : null
  if (!root) return

  const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]
  steps.forEach((step, index) => {
    root.style.setProperty(`--theme-brand-${step}`, theme.scale[index])
    root.style.setProperty(`--theme-brand-${step}-rgb`, hexToRgb(theme.scale[index]))
  })

  root.style.setProperty('--theme-brand-500-rgb', theme.brandRgb)
  root.style.setProperty('--theme-secondary-rgb', theme.secondaryRgb)
  root.style.setProperty('--theme-brand-500', theme.brandHex)
  root.style.setProperty('--theme-secondary', theme.secondaryHex)

  // Ireng native tokens & aliases from style.base.css and style.dashboard.css
  root.style.setProperty('--kn-brand', theme.primary)
  root.style.setProperty('--kn-brand-hover', theme.scale[6])
  root.style.setProperty('--kn-brand-light', theme.scale[4])
  root.style.setProperty('--kn-fuchsia', theme.secondary)
  root.style.setProperty('--kn-brand-gradient', `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`)
  
  // Aurora gradients & Landing tokens
  root.style.setProperty('--aurora-violet', theme.primary)
  root.style.setProperty('--aurora-pink', theme.secondary)
  root.style.setProperty('--aurora-gradient', `linear-gradient(135deg, ${theme.secondary}, ${theme.primary})`)
  root.style.setProperty('--aurora-gradient-text', `linear-gradient(90deg, ${theme.secondary}, ${theme.primary})`)
  
  root.dataset.accent = theme.id
}
