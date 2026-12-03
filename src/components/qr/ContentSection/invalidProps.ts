import type { ContentIssue } from "@/types/qr";
import { fieldErrorId } from "@/utils";

/** Atributos de accesibilidad de un control con (o sin) error. */
export function invalidProps(inputId: string, issue: ContentIssue | undefined) {
  return issue ? { "aria-invalid": true, "aria-describedby": fieldErrorId(inputId) } : {};
}
