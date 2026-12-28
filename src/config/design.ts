// src/config/design.ts
// Tokens de diseño del portfolio — Dirección modular futurista.
// Edita aquí para cambiar la apariencia global y sincroniza src/styles/globals.css.

export const design = {
  // ---------- Tipografía ----------
  fonts: {
    heading:
      "'Space Grotesk', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    body:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    mono: "'JetBrains Mono', 'SF Mono', Consolas, 'Liberation Mono', monospace",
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
    tight: 1.12,
    snug: 1.3,
    normal: 1.55,
    relaxed: 1.68,
  },

  // ---------- Colores ----------
  // Paleta base (Modo claro por defecto): Azul Grafito (Alto Contraste)
  // Modo oscuro alternativo: Azul Nocturno (#0d1624 / #132033) definido en globals.css
  // Contraste verificado WCAG 2.2 AA sobre #eaeff5 / #ffffff:
  //   textPrimary (#0b1220):   16.19:1 / 18.72:1
  //   textSecondary (#263547): 10.78:1 / 12.48:1
  //   textMuted (#3e5066):      7.14:1 /  8.26:1
  //   accent (#1c456b):         8.60:1 /  9.94:1
  //   footerText (#f1f6f6) sobre footerBg (#09111d): 17.5+:1
  //   footerFocus (#7cd1c7) sobre footerBg (#09111d): 10.64:1
  colors: {
    background: '#eaeff5',
    surface: '#ffffff',
    surfaceAlt: '#dde5ef',

    textPrimary: '#0b1220',
    textSecondary: '#263547',
    textMuted: '#3e5066',
    textInverse: '#ffffff',

    border: '#b8c6d8',
    borderStrong: '#8fa3bd',
    borderFocus: '#1c456b',

    // Paleta firma (5 tonos exactos solicitados)
    mint: '#90d9c0',
    turquoise: '#7cd1c7',
    aqua: '#65c3ca',
    blueDeep: '#4e9fc2',
    blueDark: '#427cad',

    // Acento accesible para enlaces, texto y estados activos (derivado de #427cad)
    accent: '#1c456b',
    accentHover: '#13324f',
    accentLight: '#dde7f1',

    // Footer oscuro (cierre visual de alto contraste en azul pizarra)
    footerBg: '#09111d',
    footerBorder: '#18273e',
    footerText: '#f1f6f6',
    footerTextMuted: '#b6c7cc',
    footerFocus: '#7cd1c7',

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

  // ---------- Bordes y radios (geometría precisa y contenida) ----------
  radius: {
    none: '0',
    sm: '2px',
    md: '3px',
    lg: '4px',
    full: '9999px',
  },

  // ---------- Sombras (profundidad sutil de capas) ----------
  shadows: {
    sm: '0 1px 2px 0 rgb(16 26 36 / 0.05)',
    md: '0 6px 18px -6px rgb(16 26 36 / 0.10), 0 2px 4px -2px rgb(16 26 36 / 0.05)',
    lg: '0 14px 30px -10px rgb(16 26 36 / 0.12), 0 4px 10px -4px rgb(16 26 36 / 0.06)',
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
