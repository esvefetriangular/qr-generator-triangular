import type { ReactNode } from "react";
import { RadioGroup } from "radix-ui";
import { cn } from "@/utils";

interface SegmentedItem {
  value: string;
  label: string;
  hint?: string;
  /** Elemento visual a la izquierda (solo en `.segmented.cards`). */
  media?: ReactNode;
}

interface SegmentedRadioProps {
  label: string;
  value: string;
  items: ReadonlyArray<SegmentedItem>;
  onValueChange: (value: string) => void;
  /** `.segmented.cards`: opciones anchas con muestra, etiqueta y ayuda alineadas a la izquierda. */
  layout?: string;
}

/** `.segmented` — Radix RadioGroup con aspecto de control segmentado. */
export function SegmentedRadio({ label, value, items, onValueChange, layout }: SegmentedRadioProps) {
  return (
    <RadioGroup.Root
      className={cn("segmented", layout)}
      aria-label={label}
      value={value}
      onValueChange={onValueChange}
      orientation="horizontal"
      style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
    >
      {items.map((item) => (
        <RadioGroup.Item key={item.value} value={item.value} className="segmented__item">
          {item.media}
          <span className="segmented__text">
            <span className="segmented__label">{item.label}</span>
            {item.hint && <span className="segmented__hint">{item.hint}</span>}
          </span>
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}
