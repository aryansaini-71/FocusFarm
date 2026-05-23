export const colors = {
  sky: "#EAF3DE",
  moss: "#3B6D11",
  leaf: "#639922",
  sprout: "#97C459",
  bark: "#6B4226",
  soil: "#3B2A1A",
  amber: "#BA7517",
  danger: "#D85A30",
  surface: "#FFFFFF",
  border: "#e0e0e0",
  coinText: "#27500A",
  textPrimary: "#1A2E0A",
  textSecondary: "#4A5F3A",
} as const;

export const typography = {
  display: { fontSize: 24, lineHeight: 32, fontWeight: "500" as const },
  heading: { fontSize: 18, lineHeight: 24, fontWeight: "500" as const },
  body: { fontSize: 14, lineHeight: 20, fontWeight: "400" as const },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: "400" as const },
  label: { fontSize: 11, lineHeight: 14, fontWeight: "500" as const },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const modalShadow = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.08,
  shadowRadius: 1,
  elevation: 1,
} as const;
