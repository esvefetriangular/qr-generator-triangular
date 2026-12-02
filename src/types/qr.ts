import type {
  BACKGROUND_MODES,
  CHECK_TONES,
  CONTENT_TYPES,
  FILL_TONES,
  MODULE_STYLES,
  SHAPE_KINDS,
  WIFI_SECURITY,
} from "@/constants";
import type { STATUS_TONES } from "@/constants/ui";

type ValueOf<T> = T[keyof T];

export type ModuleStyle = ValueOf<typeof MODULE_STYLES>;
export type ContentType = ValueOf<typeof CONTENT_TYPES>;
export type WifiSecurity = ValueOf<typeof WIFI_SECURITY>;
export type BackgroundMode = ValueOf<typeof BACKGROUND_MODES>;
export type FillTone = ValueOf<typeof FILL_TONES>;
export type StatusTone = ValueOf<typeof STATUS_TONES>;
export type CheckTone = ValueOf<typeof CHECK_TONES>;

export interface SelectOption<T extends string> {
  value: T;
  label: string;
}

/** Campos de cada tipo de contenido. */
export interface QrContent {
  type: ContentType;
  url: string;
  whatsappNumber: string;
  whatsappMessage: string;
  wifiSsid: string;
  wifiPassword: string;
  wifiSecurity: WifiSecurity;
  text: string;
}

export interface QrSettings {
  content: QrContent;
  logoId: string;
  showLogo: boolean;
  logoBackground: boolean;
  /** Porcentaje del lado del QR. */
  logoSize: number;
  background: BackgroundMode;
  moduleStyle: ModuleStyle;
  margin: number;
  showCaption: boolean;
  caption: string;
  /** Lado del PNG en píxeles. */
  resolution: number;
  /** `null` = nombre automático según el logo. */
  fileName: string | null;
}

/** Hueco central reservado para el logo (en módulos, relativo a la matriz). */
export interface LogoHole {
  start: number;
  end: number;
  size: number;
}

export interface QrMatrix {
  isDark: (row: number, col: number) => boolean;
  moduleCount: number;
  margin: number;
  total: number;
  hole: LogoHole | null;
}

export interface RectShape {
  kind: typeof SHAPE_KINDS.rect;
  x: number;
  y: number;
  width: number;
  height: number;
  radius: number;
  tone: FillTone;
}

export interface CircleShape {
  kind: typeof SHAPE_KINDS.circle;
  cx: number;
  cy: number;
  r: number;
  tone: FillTone;
}

/** Cuadrado con hueco cuadrado (anillo exterior de los patrones de posición). */
export interface RingShape {
  kind: typeof SHAPE_KINDS.ring;
  outer: Omit<RectShape, "kind" | "tone">;
  inner: Omit<RectShape, "kind" | "tone">;
  tone: FillTone;
}

export type SceneShape = RectShape | CircleShape | RingShape;

export interface LogoPlacement {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface CaptionPlacement {
  text: string;
  x: number;
  y: number;
  fontSize: number;
  letterSpacing: number;
}

/** Descripción del QR en unidades de módulo, independiente del formato de salida. */
export interface QrScene {
  width: number;
  height: number;
  shapes: SceneShape[];
  logoBackdrop: RectShape | null;
  logo: LogoPlacement | null;
  caption: CaptionPlacement | null;
}

export interface QrColors {
  foreground: string;
  background: string;
  caption: string;
}

export interface QrCheck {
  text: string;
  tone: CheckTone;
}

export interface QrStatus {
  tone: StatusTone;
  title: string;
  checks: QrCheck[];
}

export interface QrRender {
  canvas: HTMLCanvasElement | null;
  pngUrl: string | null;
  svg: string;
}

export interface QrResult extends QrRender {
  status: QrStatus;
}
