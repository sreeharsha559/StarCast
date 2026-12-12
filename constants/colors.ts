export const Colors = {
  // Background colors
  background: '#0B0B0F',
  surface: '#17171D',
  elevated: '#22222B',
  
  // Accent colors
  primary: '#D6AD60',
  primaryDark: '#B8954E',
  primaryLight: '#E8C987',
  
  // Text colors
  text: '#F5F2EB',
  textMuted: '#A1A1AA',
  textDark: '#6B6B72',
  
  // Status colors
  success: '#22C55E',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
  
  // Border colors
  border: '#2A2A33',
  borderLight: '#3A3A45',
  
  // Overlay
  overlay: 'rgba(0, 0, 0, 0.7)',
  overlayLight: 'rgba(0, 0, 0, 0.4)',
} as const;

export type ColorKeys = keyof typeof Colors;
