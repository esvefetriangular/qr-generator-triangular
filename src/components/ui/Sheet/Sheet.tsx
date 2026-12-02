import { useCallback, useState, type ReactNode } from "react";
import { Dialog } from "radix-ui";
import { BUTTON_VARIANTS, EXPORT_TEXTS, SIDES } from "@/constants";
import { useDragToDismiss } from "@/hooks/useDragToDismiss";
import { cn } from "@/utils";
import { Button } from "../Button/Button";

type Side = (typeof SIDES)[keyof typeof SIDES];

interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side: Side;
  title: string;
  description?: string;
  /** Nombre accesible del diálogo si difiere del título visible. */
  ariaLabel?: string;
  closeLabel?: string;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * `.sheet.bottom` / `.sheet.right` — Radix Dialog como hoja deslizante.
 * La hoja inferior se cierra arrastrándola hacia abajo, como en iOS.
 */
export function Sheet({
  open,
  onOpenChange,
  side,
  title,
  description,
  ariaLabel,
  closeLabel = EXPORT_TEXTS.close,
  children,
  footer,
}: SheetProps) {
  const [content, setContent] = useState<HTMLDivElement | null>(null);
  const [overlay, setOverlay] = useState<HTMLDivElement | null>(null);
  const close = useCallback(() => onOpenChange(false), [onOpenChange]);
  useDragToDismiss({ sheet: content, overlay, enabled: side === SIDES.bottom, onDismiss: close });

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay ref={setOverlay} className="sheet-overlay" />
        <Dialog.Content ref={setContent} className={cn("sheet", side)} aria-label={ariaLabel}>
          {side === SIDES.bottom && <span className="sheet__grabber" aria-hidden="true" />}
          <div className="sheet__header">
            <div className="sheet__heading">
              <Dialog.Title className="sheet__title">{title}</Dialog.Title>
              {description ? (
                <Dialog.Description className="sheet__description">{description}</Dialog.Description>
              ) : (
                <Dialog.Description className="visually-hidden">{ariaLabel ?? title}</Dialog.Description>
              )}
            </div>
            <Dialog.Close asChild>
              <Button
                variant={BUTTON_VARIANTS.soft}
                iconOnly
                icon="close"
                aria-label={closeLabel}
                className="round"
              />
            </Dialog.Close>
          </div>
          <div className="sheet__body">{children}</div>
          {footer && <div className="sheet__footer">{footer}</div>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
