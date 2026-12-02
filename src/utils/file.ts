import { DOM_ELEMENTS, FILE_NAME, MIME_TYPES } from "@/constants";

export function isImageFile(file: File | null | undefined): file is File {
  return Boolean(file && file.type.startsWith(MIME_TYPES.imagePrefix));
}

export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

/** Descarga un recurso propio y lo devuelve como data URL. */
export async function fetchAsDataUrl(url: string): Promise<string> {
  const response = await fetch(url);
  return blobToDataUrl(await response.blob());
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

/** Busca la primera imagen en un evento de pegado. */
export function findImageInClipboard(data: DataTransfer | null): File | null {
  const item = Array.from(data?.items ?? []).find((entry) =>
    entry.type.startsWith(MIME_TYPES.imagePrefix),
  );
  return item?.getAsFile() ?? null;
}

/** Dispara la descarga de un blob con el nombre dado. */
export function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement(DOM_ELEMENTS.anchor);
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

/** Normaliza el nombre que escribe el usuario: minúsculas, sin espacios ni símbolos. */
export function sanitizeFileName(value: string): string {
  return value
    .normalize(FILE_NAME.normalization)
    .replace(FILE_NAME.diacritics, "")
    .toLowerCase()
    .replace(FILE_NAME.invalidChars, FILE_NAME.separator)
    .replace(FILE_NAME.edges, "");
}
