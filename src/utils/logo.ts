import { CANVAS, MIME_TYPES, MONOGRAM_STYLE as M } from "@/constants";
import type { LogoAsset, LogoPreset } from "@/types/logo";
import { addRoundRect, createCanvas } from "./canvas";
import { fetchAsDataUrl, loadImage } from "./file";
import { getFontFamily } from "./fonts";

/** Dibuja el monograma de una marca (p. ej. "IA") como PNG. */
export function createMonogramDataUrl(text: string): string {
  const { canvas, context } = createCanvas(M.size);
  const inset = M.borderWidth / 2;
  const side = M.size - M.borderWidth;

  context.beginPath();
  addRoundRect(context, inset, inset, side, side, M.size * M.radius);
  context.fillStyle = M.background;
  context.fill();
  context.lineWidth = M.borderWidth;
  context.strokeStyle = M.border;
  context.stroke();

  context.fillStyle = M.text;
  context.font = `${M.fontWeight} ${M.size * M.fontScale}px ${getFontFamily("heading")}`;
  context.textAlign = CANVAS.textAlign;
  context.textBaseline = CANVAS.textBaseline;
  context.fillText(text, M.size / 2, M.size / 2);

  return canvas.toDataURL(MIME_TYPES.png);
}

/** Convierte un preset en un logo listo para dibujar y exportar. */
export async function loadPresetLogo(preset: LogoPreset): Promise<LogoAsset> {
  const src = preset.src
    ? await fetchAsDataUrl(preset.src)
    : createMonogramDataUrl(preset.monogram ?? preset.name);
  const image = await loadImage(src);
  // Los logos de marca son de un solo color; los monogramas no se tiñen.
  const monochrome = Boolean(preset.src);
  return { id: preset.id, name: preset.name, image, src, monogram: preset.monogram, monochrome };
}

export async function loadLogoFromSource(id: string, name: string, src: string): Promise<LogoAsset> {
  return { id, name, src, image: await loadImage(src) };
}
