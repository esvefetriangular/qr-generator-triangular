import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { BUTTON_COLORS, BUTTON_SIZES, BUTTON_VARIANTS, type IconName } from "@/constants";
import { cn } from "@/utils";
import { Icon } from "../Icon/Icon";

type ValueOf<T> = T[keyof T];

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: ValueOf<typeof BUTTON_SIZES>;
  variant?: ValueOf<typeof BUTTON_VARIANTS>;
  color?: ValueOf<typeof BUTTON_COLORS>;
  icon?: IconName;
  /** Botón cuadrado solo con ícono (requiere `aria-label`). */
  iconOnly?: boolean;
  block?: boolean;
  children?: ReactNode;
}

/** `.button.size-md.solid.primary` (+ `.icon-only`, `.block`) */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    size = BUTTON_SIZES.md,
    variant = BUTTON_VARIANTS.solid,
    color = BUTTON_COLORS.neutral,
    icon,
    iconOnly = false,
    block = false,
    className,
    type = "button",
    children,
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn("button", size, variant, color, iconOnly && "icon-only", block && "block", className)}
      {...props}
    >
      {icon && <Icon name={icon} className="button__icon" />}
      {children}
    </button>
  );
});
