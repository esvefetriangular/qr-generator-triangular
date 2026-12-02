type ClassValue = string | false | null | undefined;

/** Une clases CSS ignorando valores vacíos. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
