import { CANVAS, CAPTION_GEOMETRY, SHAPE_KINDS } from "@/constants";
import type { CaptionPlacement, QrColors, QrScene, SceneShape } from "@/types/qr";
import { addRoundRect, createCanvas, tintImage } from "./canvas";
import { getFontFamily } from "./fonts";

type Box = { x: number; y: number; width: number; height: number; radius: number };

function addBox(context: CanvasRenderingContext2D, box: Box, unit: number): void {
  addRoundRect(
    context,
    box.x * unit,
    box.y * unit,
    box.width * unit,
    box.height * unit,
    box.radius * unit,
  );
}

function drawShape(
  context: CanvasRenderingContext2D,
  shape: SceneShape,
  unit: number,
  colors: QrColors,
): void {
  const fill = colors[shape.tone];
  if (!fill) return;
  context.fillStyle = fill;
  context.beginPath();

  if (shape.kind === SHAPE_KINDS.circle) {
    context.arc(shape.cx * unit, shape.cy * unit, shape.r * unit, 0, Math.PI * 2);
    context.fill();
    return;
  }
  if (shape.kind === SHAPE_KINDS.ring) {
    addBox(context, shape.outer, unit);
    addBox(context, shape.inner, unit);
    context.fill(CANVAS.evenOdd);
    return;
  }
  if (shape.radius === 0) {
    context.fillRect(shape.x * unit, shape.y * unit, shape.width * unit, shape.height * unit);
    return;
  }
  addBox(context, shape, unit);
  context.fill();
}

function drawCaption(
  context: CanvasRenderingContext2D,
  caption: CaptionPlacement,
  unit: number,
  color: string,
): void {
  context.fillStyle = color;
  context.font = `${CAPTION_GEOMETRY.fontWeight} ${caption.fontSize * unit}px ${getFontFamily("heading")}`;
  context.textAlign = CANVAS.textAlign;
  context.textBaseline = CANVAS.textBaseline;
  if ("letterSpacing" in context) {
    context.letterSpacing = `${caption.letterSpacing * unit}px`;
  }
  context.fillText(caption.text, caption.x * unit, caption.y * unit);
}

/** Pinta la escena en un canvas de `width` píxeles de ancho. */
export function renderQrToCanvas(
  scene: QrScene,
  width: number,
  colors: QrColors,
  logo: HTMLImageElement | null,
  /** Color con el que se pinta el logo; `null` lo deja con sus colores. */
  logoTint: string | null = null,
): HTMLCanvasElement {
  const unit = width / scene.width;
  const { canvas, context } = createCanvas(width, Math.round(scene.height * unit));

  if (colors.background) {
    context.fillStyle = colors.background;
    context.fillRect(0, 0, canvas.width, canvas.height);
  }

  scene.shapes.forEach((shape) => drawShape(context, shape, unit, colors));
  if (scene.logoBackdrop) drawShape(context, scene.logoBackdrop, unit, colors);
  if (scene.logo && logo) {
    const { x, y, width: w, height: h } = scene.logo;
    const source = logoTint ? tintImage(logo, w * unit, h * unit, logoTint) : logo;
    context.drawImage(source, x * unit, y * unit, w * unit, h * unit);
  }
  if (scene.caption) drawCaption(context, scene.caption, unit, colors.caption);

  return canvas;
}
