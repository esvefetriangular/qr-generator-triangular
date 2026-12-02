import { COPY_COMMAND, DOM_ELEMENTS, MIME_TYPES } from "@/constants";

/** Copia texto al portapapeles con respaldo para navegadores antiguos. */
export async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement(DOM_ELEMENTS.textarea);
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand(COPY_COMMAND);
    textarea.remove();
    if (!copied) throw new Error(COPY_COMMAND);
  }
}

/**
 * Copia una imagen PNG. Recibe una promesa para que Safari conserve
 * el gesto del usuario mientras se genera el blob.
 */
export async function copyPngImage(blob: Promise<Blob>): Promise<void> {
  await navigator.clipboard.write([new ClipboardItem({ [MIME_TYPES.png]: blob })]);
}
