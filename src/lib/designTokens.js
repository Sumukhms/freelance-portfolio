/**
 * DESIGN TOKENS
 * 
 * The single source of truth for the Premium Portfolio System.
 * Defines colors, typography, spacing, radius, and shadows.
 */

// 1. TYPOGRAPHY SYSTEM
export const TYPOGRAPHY = {
  fonts: {
    darkLuxury: {
      display: "var(--font-space), 'Space Grotesk', sans-serif",
      body: "var(--font-inter), 'Inter', sans-serif",
      code: "var(--font-mono), 'JetBrains Mono', monospace",
    },
    warmEditorial: {
      display: "var(--font-playfair), 'Playfair Display', serif",
      body: "var(--font-dmsans), 'DM Sans', sans-serif",
      code: "var(--font-courier), 'Courier Prime', monospace",
    },
    vibrantModern: {
      display: "var(--font-sora), 'Sora', sans-serif",
      body: "var(--font-inter), 'Inter', sans-serif",
      code: "var(--font-ibm), 'IBM Plex Mono', monospace",
    },
  },
  scale: {
    xs: { size: '12px', weight: 400 },
    sm: { size: '13px', weight: 400 },
    base: { size: '14px', weight: 400 },
    lg: { size: '16px', weight: 500 },
    xl: { size: '20px', weight: 600 },
    '2xl': { size: '24px', weight: 700 },
    '3xl': { size: '32px', weight: 700 },
    '4xl': { size: '48px', weight: 800 },
  },
  lineHeight: {
    headers: 1.2,
    body: 1.6,
    code: 1.4,
  },
  letterSpacing: {
    headlines: '-1.5px', // Tighter, cinematic tracking
    body: '0.2px',       // Slightly looser for readability
    caps: '2px',         // Wide tracking for small caps
  },
};

// 2. SPACING SYSTEM (4px grid)
export const SPACING = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  '2xl': '32px',
  '3xl': '48px',
  '4xl': '64px',
};

// 3. BORDERS & SHADOWS
export const BORDERS = {
  radius: {
    none: '0px',
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px',
  },
};

// 4. THEMES
export const DARK_LUXURY = {
  id: 'dark-luxury',
  typography: {
    fonts: TYPOGRAPHY.fonts.darkLuxury,
    scale: TYPOGRAPHY.scale,
    lineHeight: TYPOGRAPHY.lineHeight,
    letterSpacing: TYPOGRAPHY.letterSpacing,
  },
  spacing: SPACING,
  radius: BORDERS.radius,
  borders: {
    // Instead of jagged solid borders, we use inset box-shadows for a flawless premium edge
    light: 'inset 0 0 0 1px rgba(255, 255, 255, 0.05)',
    medium: 'inset 0 0 0 1px rgba(255, 255, 255, 0.15)',
    glow: 'inset 0 0 0 1px rgba(0, 229, 255, 0.3)',
  },
  shadows: {
    // Multi-layered smooth drop shadows
    xs: '0 1px 2px rgba(0,0,0,0.3)',
    sm: '0 4px 6px -1px rgba(0,0,0,0.4), 0 2px 4px -1px rgba(0,0,0,0.2)',
    md: '0 10px 15px -3px rgba(0,0,0,0.5), 0 4px 6px -2px rgba(0,0,0,0.3)',
    lg: '0 20px 25px -5px rgba(0,0,0,0.6), 0 10px 10px -5px rgba(0,0,0,0.4)',
    xl: '0 30px 60px -12px rgba(0,0,0,0.8), 0 18px 36px -18px rgba(0,0,0,0.6)',
    glow: '0 0 20px rgba(0,229,255,0.3), 0 0 40px rgba(0,229,255,0.1)',
  },
  colors: {
    bg: {
      primary: '#0a0a0a',
      secondary: '#131318',
      tertiary: '#1a1a1f',
    },
    text: {
      primary: '#ffffff',
      secondary: '#999999',
      tertiary: '#666666',
    },
    accent: {
      primary: '#00e5ff',
      secondary: '#7c3aed',
    },
    status: {
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
    },
  },
};

export const WARM_EDITORIAL = {
  id: 'warm-editorial',
  typography: {
    fonts: TYPOGRAPHY.fonts.warmEditorial,
    scale: TYPOGRAPHY.scale,
    lineHeight: TYPOGRAPHY.lineHeight,
    letterSpacing: TYPOGRAPHY.letterSpacing,
  },
  spacing: SPACING,
  radius: BORDERS.radius,
  borders: {
    light: '1px solid rgba(26, 21, 16, 0.1)',
    medium: '1px solid rgba(26, 21, 16, 0.2)',
  },
  shadows: {
    xs: '0 2px 4px rgba(26,21,16,0.08)',
    sm: '0 4px 8px rgba(26,21,16,0.12)',
    md: '0 8px 16px rgba(26,21,16,0.15)',
    lg: '0 16px 32px rgba(26,21,16,0.2)',
    xl: '0 24px 48px rgba(26,21,16,0.25)',
  },
  colors: {
    bg: {
      primary: '#1a1816',
      secondary: '#24201c',
      tertiary: '#2e2924',
    },
    text: {
      primary: '#f5ede3',
      secondary: '#b3a89a',
      tertiary: '#8c8173',
    },
    accent: {
      primary: '#e87c4f',
      secondary: '#c2a172',
    },
    status: {
      success: '#84a530',
      warning: '#eab308',
      error: '#ef4444',
    },
  },
};

export const VIBRANT_GRADIENT = {
  id: 'vibrant-gradient',
  typography: {
    fonts: TYPOGRAPHY.fonts.vibrantModern,
    scale: TYPOGRAPHY.scale,
    lineHeight: TYPOGRAPHY.lineHeight,
    letterSpacing: TYPOGRAPHY.letterSpacing,
  },
  spacing: SPACING,
  radius: BORDERS.radius,
  borders: {
    light: '1px solid rgba(255, 255, 255, 0.1)',
    medium: '1px solid rgba(255, 255, 255, 0.2)',
  },
  shadows: {
    xs: '0 1px 2px rgba(0,0,0,0.3)',
    sm: '0 4px 6px rgba(0,0,0,0.2)',
    md: '0 8px 16px rgba(0,0,0,0.3)',
    lg: '0 16px 32px rgba(0,0,0,0.4)',
    xl: '0 24px 48px rgba(0,0,0,0.5)',
  },
  colors: {
    bg: {
      primary: '#0f1419',
      secondary: '#1a202c',
      tertiary: '#2d3748',
    },
    text: {
      primary: '#ffffff',
      secondary: '#b4c0d0',
      tertiary: '#7a8fa6',
    },
    accent: {
      primary: '#00d9ff',
      secondary: '#ff006e',
      tertiary: '#8338ec',
    },
    status: {
      success: '#3a86ff',
      warning: '#ffbe0b',
      error: '#ff006e',
    },
  },
};
