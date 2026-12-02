import type { ReactNode } from "react";
import { Label } from "radix-ui";
import { cn } from "@/utils";

interface FieldProps {
  label: string;
  /** Asocia la etiqueta al control. Sin `htmlFor` se pinta como texto. */
  htmlFor?: string;
  /** Valor alineado a la derecha de la etiqueta. */
  value?: ReactNode;
  hint?: string;
  hintId?: string;
  className?: string;
  children: ReactNode;
}

/** `.field` — etiqueta + control + ayuda opcional. */
export function Field({ label, htmlFor, value, hint, hintId, className, children }: FieldProps) {
  const labelNode = htmlFor ? (
    <Label.Root className="field__label" htmlFor={htmlFor}>
      {label}
    </Label.Root>
  ) : (
    <span className="field__label">{label}</span>
  );

  return (
    <div className={cn("field", className)}>
      {value !== undefined ? (
        <div className="field__head">
          {labelNode}
          <output className="field__value" htmlFor={htmlFor}>
            {value}
          </output>
        </div>
      ) : (
        labelNode
      )}
      {children}
      {hint && (
        <p className="field__hint" id={hintId}>
          {hint}
        </p>
      )}
    </div>
  );
}
