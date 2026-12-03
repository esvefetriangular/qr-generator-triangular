/** Variantes de los componentes UI (modificadores BEM). */

export const BUTTON_SIZES = {
  sm: "size-sm",
  md: "size-md",
  lg: "size-lg",
  xl: "size-xl",
} as const;

export const BUTTON_VARIANTS = {
  solid: "solid",
  outline: "outline",
  soft: "soft",
  ghost: "ghost",
} as const;

export const BUTTON_COLORS = {
  primary: "primary",
  neutral: "neutral",
  danger: "danger",
} as const;

export const STATUS_TONES = {
  ok: "ok",
  warn: "warn",
  /** El contenido tiene errores: no hay código. */
  error: "error",
  /** Falta contenido o se está escribiendo. */
  idle: "idle",
} as const;

export const SIDES = {
  bottom: "bottom",
  right: "right",
} as const;
