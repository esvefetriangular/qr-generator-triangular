import type { ReactNode } from "react";
import { Select as RadixSelect } from "radix-ui";
import type { SelectOption } from "@/types/qr";
import { Icon } from "../Icon/Icon";

interface SelectProps<T extends string> {
  id: string;
  value: T;
  options: ReadonlyArray<SelectOption<T>>;
  onValueChange: (value: T) => void;
  /** Contenido de cada opción en la lista (por defecto, su etiqueta). */
  renderOption?: (option: SelectOption<T>) => ReactNode;
  /** Contenido del botón para la opción elegida (por defecto, el de la lista). */
  renderValue?: (option: SelectOption<T>) => ReactNode;
}

/** `.select` — Radix Select. */
export function Select<T extends string>({
  id,
  value,
  options,
  onValueChange,
  renderOption,
  renderValue,
}: SelectProps<T>) {
  const selected = options.find((option) => option.value === value);
  return (
    <RadixSelect.Root value={value} onValueChange={(next) => onValueChange(next as T)}>
      <RadixSelect.Trigger id={id} className="select__trigger">
        <RadixSelect.Value>{selected && renderValue ? renderValue(selected) : undefined}</RadixSelect.Value>
        <RadixSelect.Icon className="select__icon">
          <Icon name="chevronDown" size={16} />
        </RadixSelect.Icon>
      </RadixSelect.Trigger>
      <RadixSelect.Portal>
        <RadixSelect.Content className="select__content" position="popper" sideOffset={6}>
          <RadixSelect.Viewport className="select__viewport">
            {options.map((option) => (
              <RadixSelect.Item key={option.value} value={option.value} className="select__item">
                <RadixSelect.ItemText>{renderOption ? renderOption(option) : option.label}</RadixSelect.ItemText>
                <RadixSelect.ItemIndicator className="select__indicator">
                  <Icon name="check" size={16} />
                </RadixSelect.ItemIndicator>
              </RadixSelect.Item>
            ))}
          </RadixSelect.Viewport>
        </RadixSelect.Content>
      </RadixSelect.Portal>
    </RadixSelect.Root>
  );
}
