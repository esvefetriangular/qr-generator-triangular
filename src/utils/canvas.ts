import { CANVAS, DOM_ELEMENTS } from "@/constants";

/** Crea un canvas y devuelve su contexto 2D. */
export function createCanvas(width: number, height = width) {
  const canvas = document.createElement(DOM_ELEMENTS.canvas);
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext(CANVAS.context) as CanvasRenderingContext2D;
  return { canvas, context };
}

/** Añade al trazo actual un rectángulo con esquinas redondeadas. */
export function addRoundRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): void {
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
}

/** Devuelve una copia de la imagen, del tamaño indicado, pintada de un solo color. */
export function tintImage(image: CanvasImageSource, width: number, height: number, color: string) {
  const { canvas, context } = createCanvas(Math.max(1, Math.round(width)), Math.max(1, Math.round(height)));
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  context.globalCompositeOperation = CANVAS.sourceIn;
  context.fillStyle = color;
  context.fillRect(0, 0, canvas.width, canvas.height);
  return canvas;
}

export function canvasToBlob(canvas: HTMLCanvasElement, type: string): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error(type))), type);
  });
}
