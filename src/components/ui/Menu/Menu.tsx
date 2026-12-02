import type { ReactNode } from "react";
import { DropdownMenu } from "radix-ui";
import type { IconName } from "@/constants";
import { cn } from "@/utils";
import { Icon } from "../Icon/Icon";

interface MenuItem {
  label: string;
  icon: IconName;
  onSelect: () => void;
  danger?: boolean;
}

interface MenuProps {
  label: string;
  trigger: ReactNode;
  items: ReadonlyArray<MenuItem>;
}

/** `.menu` — Radix DropdownMenu. */
export function Menu({ label, trigger, items }: MenuProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content className="menu" aria-label={label} align="end" sideOffset={6}>
          {items.map((item) => (
            <DropdownMenu.Item
              key={item.label}
              className={cn("menu__item", item.danger && "danger")}
              onSelect={item.onSelect}
            >
              <Icon name={item.icon} />
              {item.label}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
