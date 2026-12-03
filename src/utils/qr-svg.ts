import { CAPTION_GEOMETRY, FILL_TONES, SHAPE_KINDS, SVG } from "@/constants";
import type { QrColors, QrScene, SceneShape } from "@/types/qr";

type Box = { x: number; y: number; width: number; height: number; radius: number };

/** Redondea para que el SVG no arrastre decimales de coma flotante. */
function n(value: number): number {
  return Math.round(value * 1000) / 1000;
}

/** Trazo de un rectángulo redondeado como datos de `<path>`. */
function boxPath({ x, y, width, height, radius: r }: Box): string {
  if (!r) return `M${n(x)} ${n(y)}h${n(width)}v${n(height)}h${n(-width)}z`;
  return [
    `M${n(x + r)} ${n(y)}`,
    `h${n(width - 2 * r)}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(r)}`,
    `v${n(height - 2 * r)}a${n(r)} ${n(r)} 0 0 1 ${n(-r)} ${n(r)}`,
    `h${n(-(width - 2 * r))}a${n(r)} ${n(r)} 0 0 1 ${n(-r)} ${n(-r)}`,
    `v${n(-(height - 2 * r))}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(-r)}z`,
  ].join("");
}

function shapeToSvg(shape: SceneShape, colors: QrColors): string {
  const toneFill = colors[shape.tone];
  if (!toneFill) return "";
  const fill = shape.tone === FILL_TONES.background ? ` fill="${toneFill}"` : "";

  if (shape.kind === SHAPE_KINDS.circle) {
    return `<circle cx="${n(shape.cx)}" cy="${n(shape.cy)}" r="${n(shape.r)}"${fill}/>`;
  }
  if (shape.kind === SHAPE_KINDS.ring) {
    return `<path fill-rule="${SVG.evenOdd}" d="${boxPath(shape.outer)}${boxPath(shape.inner)}"${fill}/>`;
  }
  const radius = shape.radius ? ` rx="${n(shape.radius)}"` : "";
  return `<rect x="${n(shape.x)}" y="${n(shape.y)}" width="${n(shape.width)}" height="${n(shape.height)}"${radius}${fill}/>`;
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Serializa la escena como un SVG autocontenido (el logo va embebido). */
export function renderQrToSvg(
  scene: QrScene,
  pixelWidth: number,
  colors: QrColors,
  logoSrc: string | null,
  captionFont: string,
  /** Color con el que se pinta el logo; `null` lo deja con sus colores. */
  logoTint: string | null = null,
): string {
  const { width, height } = scene;
  const pixelHeight = Math.round((pixelWidth * height) / width);
  const shapes = scene.shapes.map((shape) => shapeToSvg(shape, colors)).join("");
  const backdrop = scene.logoBackdrop ? shapeToSvg(scene.logoBackdrop, colors) : "";
  const background = colors.background
    ? `<rect width="${n(width)}" height="${n(height)}" fill="${colors.background}"/>`
    : "";
  const hasLogo = Boolean(scene.logo && logoSrc);
  const tint =
    hasLogo && logoTint
      ? `<defs><filter id="${SVG.logoTintId}" color-interpolation-filters="sRGB"><feFlood flood-color="${logoTint}"/><feComposite in2="SourceAlpha" operator="in"/></filter></defs>`
      : "";
  const logo =
    scene.logo && logoSrc
      ? `<image href="${logoSrc}" x="${n(scene.logo.x)}" y="${n(scene.logo.y)}" width="${n(scene.logo.width)}" height="${n(scene.logo.height)}" preserveAspectRatio="${SVG.preserveAspectRatio}"${tint ? ` filter="url(#${SVG.logoTintId})"` : ""}/>`
      : "";
  const caption = scene.caption
    ? `<text x="${n(scene.caption.x)}" y="${n(scene.caption.y)}" text-anchor="${SVG.textAnchor}" dominant-baseline="middle" font-family="${escapeXml(captionFont)}" font-weight="${CAPTION_GEOMETRY.fontWeight}" font-size="${n(scene.caption.fontSize)}" letter-spacing="${n(scene.caption.letterSpacing)}" fill="${colors.caption}">${escapeXml(scene.caption.text)}</text>`
    : "";

  return [
    `<svg xmlns="${SVG.namespace}" viewBox="0 0 ${n(width)} ${n(height)}" width="${pixelWidth}" height="${pixelHeight}" shape-rendering="${SVG.shapeRendering}">`,
    tint,
    background,
    `<g fill="${colors.foreground}">${shapes}${backdrop}</g>`,
    logo,
    caption,
    `</svg>`,
  ].join("");
}
