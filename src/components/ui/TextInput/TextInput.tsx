import type { ComponentPropsWithRef } from "react";
import { cn } from "@/utils";

/** Acepta `ref` (React 19), p. ej. para enganchar una máscara. */
interface TextInputProps extends ComponentPropsWithRef<"input"> {
  /** Tipografía monoespaciada para URLs, números y nombres de archivo. */
  mono?: boolean;
  /** Texto fijo pegado a la derecha (p. ej. ".png / .svg"). */
  suffix?: string;
}

/** `.input` / `.input.mono` / `.input-group` */
export function TextInput({ mono = false, suffix, className, ...props }: TextInputProps) {
  const input = (
    <input
      className={cn("input", mono && "mono", suffix && "bare", className)}
      spellCheck={false}
      {...props}
    />
  );
  if (!suffix) return input;
  return (
    <div className="input-group">
      {input}
      <span className="input-group__suffix">{suffix}</span>
    </div>
  );
}
