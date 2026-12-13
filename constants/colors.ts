export const Colors = {
  // Background colors
  background: '#0B0B0F',
  surface: '#141414',
  elevated: '#191919',
  
  // Accent colors
  primary: '#D6AD60',
  primaryDark: '#B8954E',
  primaryLight: '#F5C96A',
  
  // Text colors
  text: '#FFFFFF',
  textMuted: '#A1A1AA',
  textDark: '#6B6B72',
  
  // Status colors
  success: '#22C55E',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
  
  // Border colors
  border: '#393027',
  borderLight: '#4A3E2E',
  
  // Overlay
  overlay: 'rgba(0, 0, 0, 0.7)',
  overlayLight: 'rgba(0, 0, 0, 0.4)',
} as const;

export type ColorKeys = keyof typeof Colors;
