export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const typography = {
  title: { fontSize: 24, fontWeight: '700' as const },
  heading: { fontSize: 18, fontWeight: '600' as const },
  body: { fontSize: 15, fontWeight: '400' as const },
  caption: { fontSize: 13, fontWeight: '400' as const },
};

export const lightColors = {
  background: '#F8F7F4',
  surface: '#FFFFFF',
  surfaceMuted: '#EFECE6',
  text: '#1C1B18',
  textMuted: '#6B6860',
  primary: '#D95D39',
  primaryText: '#FFFFFF',
  border: '#E2DDD5',
  error: '#C62828',
};

export const darkColors: typeof lightColors = {
  background: '#141413',
  surface: '#1F1E1C',
  surfaceMuted: '#2C2A27',
  text: '#F5F3EE',
  textMuted: '#A8A39A',
  primary: '#E8734F',
  primaryText: '#FFFFFF',
  border: '#35322E',
  error: '#EF5350',
};

export type AppColors = typeof lightColors;
