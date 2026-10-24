// Mirrors the colour tokens in src/app/globals.css. Change both together.
export const colours = {
  ink: "#1E2B2F",
  paper: "#F6F3EC",
  teal: "#0E4A55",
  "teal-soft": "#DCE8E4",
  sage: "#9DBDAE",
  clay: "#B8704F",
  "clay-deep": "#9A5638",
  white: "#FFFFFF",
} as const;

export type ColourToken = keyof typeof colours;

function channel(value: number): number {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(channel);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG 2 contrast ratio between two colours, rounded to one decimal place. */
export function contrast(a: ColourToken, b: ColourToken): number {
  const [hi, lo] = [luminance(colours[a]), luminance(colours[b])].sort((x, y) => y - x);
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 10) / 10;
}

export type ContrastGrade = "pass" | "large" | "fail";

export function grade(ratio: number): ContrastGrade {
  if (ratio >= 4.5) return "pass";
  if (ratio >= 3) return "large";
  return "fail";
}
