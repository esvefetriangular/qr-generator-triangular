import { FIELD_ERROR_SUFFIX, FIELD_FOCUS } from "@/constants";

/** Id del mensaje de error de un control (para `aria-describedby`). */
export function fieldErrorId(inputId: string): string {
  return inputId + FIELD_ERROR_SUFFIX;
}

/** Lleva la vista al control y le da el foco (respeta "reducir movimiento"). */
export function focusFieldById(inputId: string): void {
  const element = document.getElementById(inputId);
  if (!element) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: FIELD_FOCUS.scrollBlock });
  element.focus({ preventScroll: true });
}
