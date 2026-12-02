import type { InputHTMLAttributes } from "react";
import { cn } from "@/utils";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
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
