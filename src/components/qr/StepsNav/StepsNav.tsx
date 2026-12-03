import { STEP_TRACKING, STEPS_NAV_ID, STEPS_TEXTS } from "@/constants";
import { cn } from "@/utils";

interface StepsNavProps {
  /** Índice del paso a la vista. */
  active: number;
  /** Pegada arriba: más compacta y sin las descripciones. */
  stuck: boolean;
  /** El paso 1 (contenido) tiene un error. */
  contentError: boolean;
  onSelect: (index: number) => void;
}

/** `.steps-nav` (+ `.stuck`) con `.step-button` (+ `.active`, `.error`) — barra fija de pasos. */
export function StepsNav({ active, stuck, contentError, onSelect }: StepsNavProps) {
  return (
    <nav id={STEPS_NAV_ID} className={cn("steps-nav", stuck && "stuck")} aria-label={STEPS_TEXTS.aria}>
      <ol className="steps-nav__list">
        {STEPS_TEXTS.items.map((item, index) => {
          const step = index + 1;
          const isActive = index === active;
          const hasError = index === 0 && contentError;
          return (
            <li key={item.label} className="steps-nav__item">
              <button
                type="button"
                className={cn("step-button", isActive && "active", hasError && "error")}
                aria-current={isActive ? STEP_TRACKING.current : undefined}
                aria-label={STEPS_TEXTS.itemAria(step, item.label, hasError)}
                onClick={() => onSelect(index)}
              >
                <span className="step-button__number" aria-hidden="true">
                  {hasError ? STEPS_TEXTS.errorMark : step}
                </span>
                <span className="step-button__text">
                  <strong className="step-button__label">{item.label}</strong>
                  <span className="step-button__hint">{hasError ? STEPS_TEXTS.errorHint : item.hint}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
