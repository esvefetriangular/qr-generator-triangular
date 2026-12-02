import { Switch as RadixSwitch } from "radix-ui";
import { cn } from "@/utils";

interface SwitchProps {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  /** `.switch.row` ocupa todo el ancho con separador superior. */
  row?: boolean;
  /** `.switch.compact` etiqueta pequeña tipo campo. */
  compact?: boolean;
}

/** `.switch` — Radix Switch; la etiqueta es parte del botón para un área táctil grande. */
export function Switch({ label, checked, onCheckedChange, row = false, compact = false }: SwitchProps) {
  return (
    <RadixSwitch.Root
      className={cn("switch", row && "row", compact && "compact")}
      checked={checked}
      onCheckedChange={onCheckedChange}
    >
      <span className="switch__label">{label}</span>
      <span className="switch__track" aria-hidden="true">
        <RadixSwitch.Thumb className="switch__thumb" />
      </span>
    </RadixSwitch.Root>
  );
}
