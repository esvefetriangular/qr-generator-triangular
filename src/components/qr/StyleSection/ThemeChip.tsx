interface ThemeChipProps {
  background: string;
  foreground: string;
}

/** `.theme-chip` — muestra del fondo con un módulo del color del código. */
export function ThemeChip({ background, foreground }: ThemeChipProps) {
  return (
    <span className="theme-chip" style={{ backgroundColor: background }} aria-hidden="true">
      <span className="theme-chip__dot" style={{ backgroundColor: foreground }} />
    </span>
  );
}
