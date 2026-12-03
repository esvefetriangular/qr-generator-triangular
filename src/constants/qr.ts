import { EXPORT_TEXTS, STYLE_TEXTS } from "./texts";
import { DEFAULT_CONTENT } from "./content";
import { BACKGROUND_MODES } from "./brand";
import { DEFAULT_LOGO_ID } from "./logos";
import type { ModuleStyle, QrSettings, SelectOption } from "@/types/qr";

export const MODULE_STYLES = {
  square: "square",
  rounded: "rounded",
  dots: "dots",
} as const;

/** Celdas de la miniatura 3×3 que ilustra cada estilo (fila, columna). */
const PREVIEW_CELLS: ReadonlyArray<[number, number]> = [
  [0, 0], [0, 2], [0, 4], [2, 0], [2, 4], [4, 2], [4, 4], [2, 2], [4, 0],
];

export interface ModuleStyleDef extends SelectOption<ModuleStyle> {
  preview: { size: number; radius: number };
}

export const MODULE_STYLE_OPTIONS: ReadonlyArray<ModuleStyleDef> = [
  { value: MODULE_STYLES.square, label: STYLE_TEXTS.square, preview: { size: 1, radius: 0 } },
  { value: MODULE_STYLES.rounded, label: STYLE_TEXTS.rounded, preview: { size: 0.92, radius: 0.3 } },
  { value: MODULE_STYLES.dots, label: STYLE_TEXTS.dots, preview: { size: 0.86, radius: 0.5 } },
];

export const MODULE_PREVIEW = {
  viewBox: "0 0 7 7",
  cells: PREVIEW_CELLS,
  size: 30,
} as const;

export interface ResolutionOption {
  value: string;
  label: string;
  hint: string;
}

export const RESOLUTION_OPTIONS: ReadonlyArray<ResolutionOption> = [
  { value: "600", label: EXPORT_TEXTS.pixels(600), hint: EXPORT_TEXTS.resolutionHints.web },
  { value: "1200", label: EXPORT_TEXTS.pixels(1200), hint: EXPORT_TEXTS.resolutionHints.small },
  { value: "2400", label: EXPORT_TEXTS.pixels(2400), hint: EXPORT_TEXTS.resolutionHints.large },
];

export const MARGIN_OPTIONS: ReadonlyArray<SelectOption<string>> = [
  { value: "2", label: STYLE_TEXTS.marginNarrow },
  { value: "4", label: STYLE_TEXTS.marginStandard },
  { value: "6", label: STYLE_TEXTS.marginWide },
];

export const LOGO_SIZE_RANGE = {
  min: 10,
  max: 26,
  step: 1,
} as const;

export const DEFAULT_CAPTION = "Escanéame";

export const DEFAULT_SETTINGS: QrSettings = {
  content: DEFAULT_CONTENT,
  logoId: DEFAULT_LOGO_ID,
  showLogo: true,
  logoBackground: true,
  logoSize: 20,
  background: BACKGROUND_MODES.white,
  moduleStyle: MODULE_STYLES.rounded,
  margin: 4,
  showCaption: true,
  caption: DEFAULT_CAPTION,
  resolution: 1200,
  fileName: null,
};

/** Parámetros del motor QR. */
export const QR_ENGINE = {
  /** 0 = versión automática según el contenido. */
  typeNumber: 0,
  errorCorrection: "H",
} as const;

/** Tamaño del patrón de posición (esquinas) en módulos. */
export const FINDER_SIZE = 7;

/** Geometría de los módulos (en unidades de módulo). */
export const MODULE_GEOMETRY = {
  dotRadius: 0.42,
  roundedInset: 0.04,
  roundedSize: 0.92,
  roundedRadius: 0.3,
  squareOverlap: 1.02,
  finderOuterRadius: 1.6,
  finderMiddleRadius: 1,
  finderInnerRadius: 0.8,
  logoBackgroundRadius: 0.8,
} as const;

/** Texto bajo el código, proporcional al ancho total. */
export const CAPTION_GEOMETRY = {
  band: 0.12,
  fontSize: 0.064,
  baseline: 0.045,
  letterSpacing: 0.04,
  fontWeight: 700,
} as const;

/** Umbrales de legibilidad. */
export const READABILITY = {
  minContrast: 4,
  /** Fracción máxima del área del código que puede tapar el logo. */
  maxLogoArea: 0.15,
} as const;

/** Tipos de figura que componen la escena del QR. */
export const SHAPE_KINDS = {
  rect: "rect",
  circle: "circle",
  ring: "ring",
} as const;

/** Con qué color se pinta cada figura. */
export const FILL_TONES = {
  foreground: "foreground",
  background: "background",
} as const;

export const CHECK_TONES = {
  info: "info",
  warn: "warn",
  error: "error",
} as const;

