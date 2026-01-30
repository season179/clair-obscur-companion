export const colors = {
  // Background colors
  background: "#1a1a2e",
  backgroundSecondary: "#2a2a3a",
  backgroundTertiary: "#3a3a4a",
  backgroundMuted: "#4a4a5a",

  // Text colors
  textBright: "#ffffff",
  text: "#f0f0f0",
  textMuted: "#b0b0b0",
  textDisabled: "#6a6a7a",

  // Brand colors
  primary: "#8b5cf6",
  success: "#22c55e",

  // Border colors
  border: "#3a3a4a",
} as const;

export type ColorKey = keyof typeof colors;
