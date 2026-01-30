export const colors = {
  // Background colors
  background: "#1a1a2e",
  backgroundSecondary: "#2a2a3a",
  backgroundTertiary: "#3a3a4a",
  backgroundMuted: "#4a4a5a",

  // Text colors
  textBright: "#ffffff",
  text: "#e0e0e0",
  textMuted: "#a0a0a0",
  textDisabled: "#6a6a7a",

  // Brand colors
  primary: "#8b5cf6",
  success: "#22c55e",

  // Border colors
  border: "#3a3a4a",
} as const;

export type ColorKey = keyof typeof colors;
