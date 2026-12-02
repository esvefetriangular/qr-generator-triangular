import { DATE_LOCALE, HISTORY_TEXTS } from "@/constants";

const ONE_DAY_MS = 86_400_000;

/** Número con coma decimal en español: 9,6 */
export function formatDecimal(value: number, digits = 1): string {
  return value.toLocaleString(DATE_LOCALE, {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits,
  });
}

function startOfDay(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

/** "Hoy, 3:42 p. m." · "Ayer, 10:15 a. m." · "28 nov." */
export function formatWhen(iso: string, now = new Date()): string {
  const date = new Date(iso);
  const days = Math.round((startOfDay(now) - startOfDay(date)) / ONE_DAY_MS);
  const time = date.toLocaleTimeString(DATE_LOCALE, { hour: "numeric", minute: "2-digit" });
  if (days === 0) return `${HISTORY_TEXTS.today}, ${time}`;
  if (days === 1) return `${HISTORY_TEXTS.yesterday}, ${time}`;
  return date.toLocaleDateString(DATE_LOCALE, { day: "numeric", month: "short" });
}
