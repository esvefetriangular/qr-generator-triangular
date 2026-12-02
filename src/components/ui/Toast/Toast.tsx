import { Toast as RadixToast } from "radix-ui";
import { TOAST_DURATION_MS } from "@/constants";
import { Icon } from "../Icon/Icon";

interface ToastProps {
  /** Cambia en cada aviso para reiniciar el temporizador. */
  toastKey: number | null;
  message: string | null;
  actionLabel: string;
  onAction: () => void;
  onDismiss: () => void;
}

/** `.toast` — Radix Toast con una acción. Incluye su Provider y Viewport. */
export function Toast({ toastKey, message, actionLabel, onAction, onDismiss }: ToastProps) {
  return (
    <RadixToast.Provider duration={TOAST_DURATION_MS}>
      {message && (
        <RadixToast.Root
          key={toastKey}
          className="toast"
          onOpenChange={(open) => !open && onDismiss()}
        >
          <Icon name="check" className="toast__icon" strokeWidth={2.4} />
          <RadixToast.Description className="toast__message">{message}</RadixToast.Description>
          <RadixToast.Action asChild altText={actionLabel}>
            <button type="button" className="toast__action" onClick={onAction}>
              {actionLabel}
            </button>
          </RadixToast.Action>
        </RadixToast.Root>
      )}
      <RadixToast.Viewport className="toast-viewport" />
    </RadixToast.Provider>
  );
}
