import type {
  BACKGROUND_MODES,
  CHECK_TONES,
  CONTENT_STATES,
  CONTENT_TYPES,
  FILL_TONES,
  ISSUE_CODES,
  MODULE_STYLES,
  PHONE_COUNTRIES,
  SHAPE_KINDS,
  WIFI_SECURITY,
} from "@/constants";
import type { STATUS_TONES } from "@/constants/ui";

type ValueOf<T> = T[keyof T];

export type ModuleStyle = ValueOf<typeof MODULE_STYLES>;
export type ContentType = ValueOf<typeof CONTENT_TYPES>;
export type WifiSecurity = ValueOf<typeof WIFI_SECURITY>;
/** Código ISO del país del indicativo de WhatsApp. */
export type PhoneCountry = keyof typeof PHONE_COUNTRIES;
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
  whatsappCountry: PhoneCountry;
  /** Número nacional, sin el indicativo. */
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
  /** El contenido es válido pero no cabe en un QR. */
  tooLong: boolean;
}

/** Campos editables del paso 1. */
export type ContentField = Exclude<keyof QrContent, "type">;

export type ContentState = ValueOf<typeof CONTENT_STATES>;

/** Un error o advertencia de un campo del paso 1. */
export interface ContentIssue {
  /** `null` cuando no corresponde a un campo concreto. */
  field: ContentField | null;
  message: string;
  /** Permite ofrecer una corrección rápida (p. ej. agregar https://). */
  code?: ValueOf<typeof ISSUE_CODES>;
}

export interface ContentValidation {
  state: ContentState;
  errors: ContentIssue[];
  /** Errores que ya se muestran (no los del campo que se está escribiendo). */
  visibleErrors: ContentIssue[];
  warnings: ContentIssue[];
}

export type FieldErrors = Partial<Record<ContentField, ContentIssue>>;
