export const colors = {
  warmIvory: '#FFF8F0',
  pureWhite: '#FFFFFF',
  paleMint: '#E8F0EA',
  warmSand: '#EAE1D7',
  deepTeal: '#174A45',
  darkTeal: '#103B37',
  coral: '#E76F51',
  coralSoft: 'rgba(231, 111, 81, 0.15)',
  goldenAmber: '#F2C078',
  goldenAmberSoft: 'rgba(242, 192, 120, 0.2)',
  darkEspresso: '#302E2B',
  onSurfaceVariant: '#666059',
  warmGrey: '#817A73',
  success: '#174A45',
  warning: '#B45309',
  error: '#BA1A1A',
} as const;

export const fonts = {
  display: 'Gelasio_500Medium',
  displayItalic: 'Gelasio_400Regular_Italic',
  body: 'Lato_400Regular',
  bodyBold: 'Lato_700Bold',
  mono: 'RedHatMono_500Medium',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  page: 24,
} as const;

export const radii = {
  sm: 2,
  default: 4,
  md: 8,
  lg: 12,
  full: 9999,
} as const;

export const shadowSm = {
  shadowColor: '#302E2B',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.05,
  shadowRadius: 2,
  elevation: 1,
} as const;
