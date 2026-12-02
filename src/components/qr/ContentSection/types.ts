import type { UpdateContent } from "@/hooks";
import type { QrContent } from "@/types/qr";

export interface ContentFieldsProps {
  content: QrContent;
  updateContent: UpdateContent;
}
