export const Typography = {
  // Font sizes
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
  display: 32,
  hero: 40,
  
  // Font weights
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  
  // Line heights
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.75,
} as const;

export const FontSizes = {
  xs: Typography.xs,
  sm: Typography.sm,
  md: Typography.md,
  lg: Typography.lg,
  xl: Typography.xl,
  xxl: Typography.xxl,
  xxxl: Typography.xxxl,
  display: Typography.display,
  hero: Typography.hero,
} as const;

export const FontWeights = {
  regular: Typography.regular,
  medium: Typography.medium,
  semibold: Typography.semibold,
  bold: Typography.bold,
} as const;
