// eSports App Theme - Dark Mode with Neon Accents

export const colors = {
  // Base colors
  background: '#0D0D15',
  surface: '#1A1A2E',
  surfaceLight: '#252542',
  surfaceLighter: '#2F2F4A',

  // Primary colors (neon accents)
  primary: '#7C3AED',        // Purple neon
  primaryLight: '#9F67FF',
  primaryDark: '#5B21B6',

  secondary: '#06B6D4',      // Cyan
  secondaryLight: '#22D3EE',
  secondaryDark: '#0891B2',

  accent: '#3B82F6',         // Electric blue
  accentLight: '#60A5FA',
  accentDark: '#2563EB',

  // Semantic colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  live: '#EF4444',

  // Text colors
  text: '#FFFFFF',
  textSecondary: '#A1A1AA',
  textMuted: '#71717A',

  // Border colors
  border: '#27273A',
  borderLight: '#3F3F5A',

  // Gradient presets
  gradients: {
    primary: ['#7C3AED', '#3B82F6'],
    secondary: ['#06B6D4', '#7C3AED'],
    accent: ['#3B82F6', '#06B6D4'],
    surface: ['#1A1A2E', '#0D0D15'],
    card: ['#252542', '#1A1A2E'],
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  h4: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
};

export const shadows = {
  sm: {
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  glow: {
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
};

export default {
  colors,
  spacing,
  borderRadius,
  typography,
  shadows,
};
