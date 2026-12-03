import type { UpdateContent } from "@/hooks";
import type { FieldErrors, QrContent } from "@/types/qr";

export interface ContentFieldsProps {
  content: QrContent;
  updateContent: UpdateContent;
  /** Primer error visible de cada campo. */
  errors: FieldErrors;
  /** Al salir de un campo se revisa de inmediato (sin esperar la pausa). */
  onFieldBlur: () => void;
}
