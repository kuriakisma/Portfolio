// src/config/design.ts
// Tokens de diseño del portfolio.
// Edita aquí para cambiar la apariencia global sin tocar componentes ni páginas.

export const design = {
  // ---------- Tipografía ----------
  // Cambia 'Inter' por cualquier fuente de Google Fonts o local.
  fonts: {
    heading: "'Inter', 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    body: "'Inter', 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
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
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },

  // ---------- Colores ----------
  colors: {
    // Fondo y superficie
    background: '#ffffff',
    surface: '#fafafa',
    surfaceAlt: '#f5f5f5',

    // Texto
    textPrimary: '#111827',
    textSecondary: '#4b5563',
    textMuted: '#9ca3af',
    textInverse: '#ffffff',

    // Bordes y divisores
    border: '#e5e7eb',
    borderFocus: '#2563eb',

    // Acento principal (cambia este color para cambiar el "look" del sitio)
    accent: '#2563eb',
    accentHover: '#1d4ed8',
    accentLight: '#eff6ff',

    // Estados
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
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    full: '9999px',
  },

  // ---------- Sombras ----------
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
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
    xl: '1280px',
    full: '100%',
  },
} as const;

export type Design = typeof design;
