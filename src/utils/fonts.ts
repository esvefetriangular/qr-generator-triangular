import { FONT_FALLBACK, FONT_VARIABLES } from "@/constants";

type FontRole = keyof typeof FONT_VARIABLES;

/**
 * Familia real que next/font asignó a una variable CSS.
 * Necesaria para dibujar en canvas, que no entiende `var(...)`.
 */
export function getFontFamily(role: FontRole): string {
  if (typeof document === "undefined") return FONT_FALLBACK;
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(FONT_VARIABLES[role])
    .trim();
  return value ? `${value}, ${FONT_FALLBACK}` : FONT_FALLBACK;
}
