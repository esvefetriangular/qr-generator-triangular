import type { ReactNode } from "react";

/** `.field-row` — campos en línea que se apilan en pantallas estrechas. */
export function FieldRow({ children }: { children: ReactNode }) {
  return <div className="field-row">{children}</div>;
}
