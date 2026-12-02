import { MODULE_PREVIEW } from "@/constants";

interface ModuleStyleIconProps {
  /** Lado de cada celda (1 = módulo completo). */
  size: number;
  radius: number;
}

/** Miniatura de 9 módulos que ilustra un estilo. */
export function ModuleStyleIcon({ size, radius }: ModuleStyleIconProps) {
  const offset = (1 - size) / 2 + 1;
  return (
    <svg
      className="tile__icon"
      width={MODULE_PREVIEW.size}
      height={MODULE_PREVIEW.size}
      viewBox={MODULE_PREVIEW.viewBox}
      aria-hidden="true"
    >
      {MODULE_PREVIEW.cells.map(([row, col]) => (
        <rect
          key={`${row}-${col}`}
          x={col + offset}
          y={row + offset}
          width={size}
          height={size}
          rx={radius}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}
