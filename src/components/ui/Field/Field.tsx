import type { ReactNode } from "react";
import { Label } from "radix-ui";
import { cn, fieldErrorId } from "@/utils";
import { Icon } from "../Icon/Icon";

interface FieldProps {
  label: string;
  /** Asocia la etiqueta al control. Sin `htmlFor` se pinta como texto. */
  htmlFor?: string;
  /** Valor alineado a la derecha de la etiqueta. */
  value?: ReactNode;
  hint?: string;
  hintId?: string;
  /** Mensaje de error: reemplaza la ayuda y marca el campo como inválido. */
  error?: string | null;
  /** Acción rápida junto al error (p. ej. "Agregar https://"). */
  errorAction?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** `.field` — etiqueta + control + ayuda opcional. */
export function Field({
  label,
  htmlFor,
  value,
  hint,
  hintId,
  error,
  errorAction,
  className,
  children,
}: FieldProps) {
  const labelNode = htmlFor ? (
    <Label.Root className="field__label" htmlFor={htmlFor}>
      {label}
    </Label.Root>
  ) : (
    <span className="field__label">{label}</span>
  );

  return (
    <div className={cn("field", error ? "invalid" : null, className)}>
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
      {error ? (
        <div className="field__error" id={htmlFor && fieldErrorId(htmlFor)} role="alert">
          <Icon name="errorCircle" size={16} strokeWidth={2.2} className="field__error-icon" />
          <span className="field__error-text">{error}</span>
          {errorAction}
        </div>
      ) : (
        hint && (
          <p className="field__hint" id={hintId}>
            {hint}
          </p>
        )
      )}
    </div>
  );
}
