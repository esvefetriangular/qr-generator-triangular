import { useState, type ReactNode } from "react";
import { Tabs as RadixTabs } from "radix-ui";
import type { IconName } from "@/constants";
import { useSlidingIndicator } from "@/hooks/useSlidingIndicator";
import { Icon } from "../Icon/Icon";

interface TabItem<T extends string> {
  value: T;
  label: string;
  icon?: IconName;
}

interface TabsProps<T extends string> {
  label: string;
  value: T;
  items: ReadonlyArray<TabItem<T>>;
  onValueChange: (value: T) => void;
  children: ReactNode;
}

/**
 * `.tabs` — Radix Tabs con lista segmentada. El fondo de la pestaña activa
 * (`.tabs__indicator`) se desliza hasta la elegida y toma su tamaño.
 * Los paneles van como `TabsPanel`.
 */
export function Tabs<T extends string>({ label, value, items, onValueChange, children }: TabsProps<T>) {
  const [list, setList] = useState<HTMLDivElement | null>(null);
  useSlidingIndicator(list, value);

  return (
    <RadixTabs.Root className="tabs" value={value} onValueChange={(next) => onValueChange(next as T)}>
      <RadixTabs.List ref={setList} className="tabs__list" aria-label={label}>
        <span className="tabs__indicator" aria-hidden="true" />
        {items.map((item) => (
          <RadixTabs.Trigger key={item.value} value={item.value} className="tabs__trigger">
            {item.icon && <Icon name={item.icon} size={16} className="tabs__icon" />}
            <span>{item.label}</span>
          </RadixTabs.Trigger>
        ))}
      </RadixTabs.List>
      {children}
    </RadixTabs.Root>
  );
}

export function TabsPanel({ value, children }: { value: string; children: ReactNode }) {
  return (
    <RadixTabs.Content value={value} className="tabs__panel">
      {children}
    </RadixTabs.Content>
  );
}
