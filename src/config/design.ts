// src/config/design.ts
// Tokens de diseño del portfolio.
// Edita aquí para cambiar la apariencia global y sincroniza src/styles/globals.css.

export const design = {
  // ---------- Tipografía ----------
  fonts: {
    heading:
      "'Inter', 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    body:
      "'Inter', 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    mono: "'Source Code Pro', 'SF Mono', Consolas, 'Liberation Mono', monospace",
  },
  fontSizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
  },
  fontWeights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeights: {
    tight: 1.15,
    snug: 1.3,
    normal: 1.55,
    relaxed: 1.7,
  },

  // ---------- Colores ----------
  // Contraste verificado contra #ffffff:
  // textPrimary (#111827): 17.7:1
  // textSecondary (#4b5563): 7.56:1
  // textMuted (#596575): 5.86:1 (cumple WCAG 2.2 AA para texto pequeño)
  // accent (#2563eb): 5.17:1
  colors: {
    background: '#ffffff',
    surface: '#fafafa',
    surfaceAlt: '#f5f5f5',

    textPrimary: '#111827',
    textSecondary: '#4b5563',
    textMuted: '#596575',
    textInverse: '#ffffff',

    border: '#e5e7eb',
    borderStrong: '#d1d5db',
    borderFocus: '#2563eb',

    accent: '#2563eb',
    accentHover: '#1d4ed8',
    accentLight: '#eff6ff',

    // Footer oscuro (cierre visual de alto contraste)
    footerBg: '#111827',
    footerBorder: '#1f2937',
    footerText: '#f9fafb',
    footerTextMuted: '#d1d5db',
    footerFocus: '#60a5fa',

    success: '#16a34a',
    warning: '#d97706',
    error: '#dc2626',
  },

  // ---------- Espaciado ----------
  spacing: {
    0: '0',
    1: '0.25rem',
    2: '0.5rem',
    3: '0.75rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    8: '2rem',
    10: '2.5rem',
    12: '3rem',
    16: '4rem',
    20: '5rem',
    24: '6rem',
  },

  // ---------- Bordes y radios ----------
  radius: {
    none: '0',
    sm: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    full: '9999px',
  },

  // ---------- Sombras (uso mínimo) ----------
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.06)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.06)',
  },

  // ---------- Breakpoints ----------
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },

  // ---------- Ancho máximo del contenedor ----------
  container: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1120px',
    full: '100%',
  },
} as const;

export type Design = typeof design;
