import type { ReactNode } from "react";

interface SectionCardProps {
  step: number;
  /** Ancla de la barra de pasos. */
  id?: string;
  title: string;
  /** Control alineado a la derecha del título (p. ej. un interruptor). */
  action?: ReactNode;
  children: ReactNode;
}

/** `.section-card` — tarjeta numerada de cada paso. */
export function SectionCard({ id, step, title, action, children }: SectionCardProps) {
  return (
    <div className="section-card" id={id} tabIndex={id ? -1 : undefined}>
      <div className="section-card__head">
        <div className="section-card__heading">
          <span className="section-card__step" aria-hidden="true">
            {step}
          </span>
          <h2 className="section-card__title">{title}</h2>
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}
