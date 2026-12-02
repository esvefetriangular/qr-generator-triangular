import type { ReactNode } from "react";
import { RadioGroup } from "radix-ui";
import { cn } from "@/utils";

interface TileGroupProps {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  /** Modificador de rejilla: `.tile-group.presets` o `.tile-group.styles`. */
  layout: string;
  children: ReactNode;
}

/** `.tile-group` — Radix RadioGroup de tarjetas seleccionables. */
export function TileGroup({ label, value, onValueChange, layout, children }: TileGroupProps) {
  return (
    <RadioGroup.Root
      className={cn("tile-group", layout)}
      aria-label={label}
      value={value}
      onValueChange={onValueChange}
    >
      {children}
    </RadioGroup.Root>
  );
}

interface TileProps {
  value: string;
  /** `.tile.stacked` (ícono arriba) o `.tile.inline` (ícono a la izquierda). */
  layout: string;
  children: ReactNode;
}

export function Tile({ value, layout, children }: TileProps) {
  return (
    <RadioGroup.Item value={value} className={cn("tile", layout)}>
      {children}
    </RadioGroup.Item>
  );
}
