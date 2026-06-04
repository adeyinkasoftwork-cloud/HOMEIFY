/** Homeify premium design tokens — reference UI (cream, forest green, glass) */

export const palette = {
  primary: '#1B4D3E',
  primaryDark: '#143D31',
  primaryLight: '#2A6B56',
  secondary: '#E8F3EF',
  secondaryMuted: '#D4EBE3',
  accentGold: '#F5A623',

  background: '#FDF8F5',
  backgroundAlt: '#FAF6F2',
  surface: '#FFFFFF',
  surfaceGlass: 'rgba(255,255,255,0.72)',

  text: '#1A1F1E',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  textInverse: '#FFFFFF',

  border: '#EDE8E3',
  borderLight: '#F5F0EB',
  divider: '#EDE8E3',

  black: '#000000',
  success: '#22A06B',
  successLight: '#E8F8F0',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  error: '#DC2626',
  errorLight: '#FEE2E2',
  info: '#3B82F6',
  infoLight: '#DBEAFE',

  star: '#F5A623',
  verified: '#1B4D3E',
  featured: '#F59E0B',
  new: '#22A06B',
  rent: '#22A06B',
  sale: '#3B82F6',

  overlay: 'rgba(0,0,0,0.4)',
  overlayLight: 'rgba(0,0,0,0.2)',
  glassBorder: 'rgba(255,255,255,0.5)',
} as const;

export const paletteDark = {
  primary: '#3D8B72',
  primaryDark: '#2A6B56',
  primaryLight: '#5BA88E',
  secondary: '#1E3D34',
  secondaryMuted: '#2A4D42',
  accentGold: '#FBBF24',

  background: '#0F1412',
  backgroundAlt: '#151A18',
  surface: '#1C2421',
  surfaceGlass: 'rgba(28,36,33,0.85)',

  text: '#F5F7F6',
  textSecondary: '#A8B5B0',
  textMuted: '#6B7A74',
  textInverse: '#0F1412',

  border: '#2A3532',
  borderLight: '#232D2A',
  divider: '#2A3532',

  black: '#000000',
  success: '#3DCC8E',
  successLight: '#1A3D2E',
  warning: '#FBBF24',
  warningLight: '#3D3520',
  error: '#F87171',
  errorLight: '#3D2020',
  info: '#60A5FA',
  infoLight: '#1E2D3D',

  star: '#FBBF24',
  verified: '#3D8B72',
  featured: '#FBBF24',
  new: '#3DCC8E',
  rent: '#3DCC8E',
  sale: '#60A5FA',

  overlay: 'rgba(0,0,0,0.65)',
  overlayLight: 'rgba(0,0,0,0.4)',
  glassBorder: 'rgba(255,255,255,0.12)',
} as const;

export const themePresets = {
  default: { light: palette, dark: paletteDark },
  forest: { light: { ...palette, primary: '#1B4D3E' }, dark: paletteDark },
  ocean: {
    light: { ...palette, primary: '#1E3A5F', secondary: '#E8F0F8' },
    dark: { ...paletteDark, primary: '#4A90D9' },
  },
  luxury: {
    light: { ...palette, primary: '#2C1810', accentGold: '#C9A227', background: '#FAF7F2' },
    dark: { ...paletteDark, primary: '#8B7355' },
  },
} as const;

export type ThemePresetId = keyof typeof themePresets;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
  massive: 48,
} as const;

export const radius = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 28,
  xxl: 32,
  pill: 999,
  full: 9999,
} as const;

export const typography = {
  fontFamily: {
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semiBold: 'Inter_600SemiBold',
    bold: 'Inter_700Bold',
  },
  sizes: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
    xxxl: 28,
    display: 32,
    hero: 36,
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.65,
  },
} as const;

export const shadows = {
  sm: {
    shadowColor: '#1B4D3E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  md: {
    shadowColor: '#1B4D3E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6,
  },
  lg: {
    shadowColor: '#1B4D3E',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.1,
    shadowRadius: 28,
    elevation: 10,
  },
} as const;

export const motion = {
  fast: 150,
  normal: 280,
  slow: 420,
} as const;

export type ColorScheme = 'light' | 'dark';

export function getColors(scheme: ColorScheme, presetId: ThemePresetId = 'default') {
  const preset = themePresets[presetId];
  return scheme === 'dark' ? preset.dark : preset.light;
}
