import {
  CAPTION_GEOMETRY,
  FILL_TONES,
  FINDER_SIZE,
  MODULE_GEOMETRY as G,
  MODULE_STYLES,
  SHAPE_KINDS,
} from "@/constants";
import type {
  CaptionPlacement,
  FillTone,
  LogoPlacement,
  ModuleStyle,
  QrMatrix,
  QrScene,
  RectShape,
  RingShape,
  SceneShape,
} from "@/types/qr";
import { isFinderModule, isInsideHole } from "./qr-matrix";

function rect(
  x: number,
  y: number,
  size: number,
  radius: number,
  tone: FillTone = FILL_TONES.foreground,
): RectShape {
  return { kind: SHAPE_KINDS.rect, x, y, width: size, height: size, radius, tone };
}

/** Figura de un módulo de datos según el estilo elegido. */
function moduleShape(x: number, y: number, style: ModuleStyle): SceneShape {
  if (style === MODULE_STYLES.dots) {
    return { kind: SHAPE_KINDS.circle, cx: x + 0.5, cy: y + 0.5, r: G.dotRadius, tone: FILL_TONES.foreground };
  }
  if (style === MODULE_STYLES.rounded) {
    return rect(x + G.roundedInset, y + G.roundedInset, G.roundedSize, G.roundedRadius);
  }
  return rect(x, y, G.squareOverlap, 0);
}

function dataModuleShapes(matrix: QrMatrix, style: ModuleStyle): SceneShape[] {
  const { moduleCount, margin, hole, isDark } = matrix;
  const shapes: SceneShape[] = [];
  for (let row = 0; row < moduleCount; row++) {
    for (let col = 0; col < moduleCount; col++) {
      if (!isDark(row, col)) continue;
      if (isFinderModule(row, col, moduleCount) || isInsideHole(row, col, hole)) continue;
      shapes.push(moduleShape(margin + col, margin + row, style));
    }
  }
  return shapes;
}

/** Los tres patrones de posición: anillo exterior (con hueco real) y centro. */
function finderShapes(matrix: QrMatrix, style: ModuleStyle): SceneShape[] {
  const { moduleCount, margin } = matrix;
  const rounding = style === MODULE_STYLES.square ? 0 : 1;
  const far = moduleCount - FINDER_SIZE;
  const corners: Array<[number, number]> = [
    [0, 0],
    [0, far],
    [far, 0],
  ];

  return corners.flatMap(([row, col]) => {
    const x = margin + col;
    const y = margin + row;
    const ring: RingShape = {
      kind: SHAPE_KINDS.ring,
      outer: { x, y, width: FINDER_SIZE, height: FINDER_SIZE, radius: rounding * G.finderOuterRadius },
      inner: {
        x: x + 1,
        y: y + 1,
        width: FINDER_SIZE - 2,
        height: FINDER_SIZE - 2,
        radius: rounding * G.finderMiddleRadius,
      },
      tone: FILL_TONES.foreground,
    };
    return [ring, rect(x + 2, y + 2, FINDER_SIZE - 4, rounding * G.finderInnerRadius)];
  });
}

/** Ajusta el logo dentro del hueco conservando su proporción. */
function logoPlacement(matrix: QrMatrix, aspectRatio: number): LogoPlacement | null {
  const { hole, margin, moduleCount } = matrix;
  if (!hole) return null;
  const origin = margin + (moduleCount - hole.size) / 2;
  const width = aspectRatio > 1 ? hole.size : hole.size * aspectRatio;
  const height = aspectRatio > 1 ? hole.size / aspectRatio : hole.size;
  return {
    x: origin + (hole.size - width) / 2,
    y: origin + (hole.size - height) / 2,
    width,
    height,
  };
}

function captionPlacement(total: number, text: string): CaptionPlacement {
  return {
    text,
    x: total / 2,
    y: total + total * CAPTION_GEOMETRY.baseline,
    fontSize: total * CAPTION_GEOMETRY.fontSize,
    letterSpacing: total * CAPTION_GEOMETRY.fontSize * CAPTION_GEOMETRY.letterSpacing,
  };
}

interface SceneOptions {
  style: ModuleStyle;
  logoAspectRatio: number | null;
  logoBackground: boolean;
  /** `null` = sin texto bajo el código. */
  caption: string | null;
}

/** Describe el QR completo como figuras en unidades de módulo. */
export function buildQrScene(matrix: QrMatrix, options: SceneOptions): QrScene {
  const { hole, margin, total } = matrix;
  const hasLogo = Boolean(hole && options.logoAspectRatio !== null);
  const caption = options.caption ? captionPlacement(total, options.caption) : null;

  return {
    width: total,
    height: caption ? total + total * CAPTION_GEOMETRY.band : total,
    shapes: [...dataModuleShapes(matrix, options.style), ...finderShapes(matrix, options.style)],
    logoBackdrop:
      hasLogo && hole && options.logoBackground
        ? rect(
            margin + hole.start,
            margin + hole.start,
            hole.end - hole.start,
            G.logoBackgroundRadius,
            FILL_TONES.background,
          )
        : null,
    logo: hasLogo ? logoPlacement(matrix, options.logoAspectRatio as number) : null,
    caption,
  };
}
