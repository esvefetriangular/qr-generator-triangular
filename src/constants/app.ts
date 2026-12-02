/** Valores técnicos que no son copia de interfaz. */

export const MIME_TYPES = {
  png: "image/png",
  svg: "image/svg+xml",
  imagePrefix: "image/",
} as const;

export const ACCEPTED_IMAGE_TYPES = "image/*";

export const FILE_EXTENSIONS = {
  png: ".png",
  svg: ".svg",
} as const;

export const FILE_NAME = {
  prefix: "qr-",
  normalization: "NFD",
  diacritics: /[\u0300-\u036f]/g,
  invalidChars: /[^a-z0-9._-]+/g,
  separator: "-",
  edges: /^[-.]+|[-.]+$/g,
} as const;

export const SVG = {
  namespace: "http://www.w3.org/2000/svg",
  shapeRendering: "geometricPrecision",
  preserveAspectRatio: "xMidYMid meet",
  evenOdd: "evenodd",
  textAnchor: "middle",
} as const;

export const DOM_ELEMENTS = {
  canvas: "canvas",
  textarea: "textarea",
  anchor: "a",
} as const;

export const CANVAS = {
  context: "2d",
  textAlign: "center",
  textBaseline: "middle",
  alphabetic: "alphabetic",
  evenOdd: "evenodd",
} as const;

/** Variables CSS donde next/font publica cada familia. */
export const FONT_VARIABLES = {
  body: "--font-body",
  heading: "--font-heading",
  mono: "--font-mono",
} as const;

export const FONT_FALLBACK = "sans-serif";

export const LOCALE = "es";
export const DATE_LOCALE = "es-CO";

export const DOM_EVENTS = {
  paste: "paste",
  storage: "storage",
  scroll: "scroll",
  click: "click",
  pointerDown: "pointerdown",
  pointerMove: "pointermove",
  pointerUp: "pointerup",
  pointerCancel: "pointercancel",
} as const;

export const COPY_COMMAND = "copy";

export const STORAGE_KEYS = {
  history: "triangular-qr:history",
} as const;

export const HISTORY = {
  max: 30,
  thumbnailSize: 160,
  /** No se guarda en el historial un logo subido más pesado que esto (caracteres). */
  maxCustomLogoLength: 300_000,
} as const;

export const TOAST_DURATION_MS = 3500;

export const SCROLL_BEHAVIOR = "smooth";

/** Header que se oculta al bajar y reaparece al subir. */
export const SCROLL_HEADER = {
  /** Desplazamiento mínimo (px) para considerar un cambio de dirección. */
  threshold: 8,
  /** Por encima de esta posición (px) el header siempre se muestra. */
  revealZone: 120,
} as const;

/** Gesto de arrastrar hacia abajo para cerrar la hoja inferior (estilo iOS). */
export const SHEET_DRAG = {
  /** Píxeles que hay que mover antes de considerar que es un arrastre y no un toque. */
  activation: 6,
  /** Fracción del alto de la hoja que, al soltar, la cierra. */
  closeRatio: 0.25,
  /** Velocidad (px/ms) que cierra la hoja aunque no se haya arrastrado mucho. */
  closeVelocity: 0.5,
  /** Resistencia al arrastrar hacia arriba (0 = ninguna respuesta). */
  upwardResistance: 0.15,
  /** Opacidad mínima del fondo oscuro mientras se arrastra. */
  minOverlayOpacity: 0.2,
  durationMs: 220,
  /** Tiempo durante el que se ignora el clic que sigue a un arrastre. */
  clickGuardMs: 300,
  easing: "cubic-bezier(0.32, 0.72, 0, 1)",
  /** Clase que indica que el contenido de la hoja tiene scroll propio. */
  scrollableClass: "scrollable",
  /** Elementos donde el arrastre no empieza (para poder escribir y seleccionar texto). */
  ignoreSelector: "input, textarea, select, [contenteditable='true']",
  bodySelector: ".sheet__body",
} as const;

/** Indicador que se desliza bajo la opción activa de un control segmentado. */
export const SLIDING_INDICATOR = {
  activeSelector: '[data-state="active"]',
  childrenSelector: ":scope > *",
  /** Clase que habilita la transición después de la primera medición (evita animar al cargar). */
  readyClass: "indicator-ready",
  vars: {
    x: "--indicator-x",
    y: "--indicator-y",
    width: "--indicator-width",
    height: "--indicator-height",
  },
} as const;

/** Campos de texto que crecen con su contenido. */
export const TEXT_FIELD = {
  /** Saltos de línea que se eliminan en campos de una sola línea lógica (p. ej. URLs). */
  lineBreaks: /[\r\n]+/g,
  enterKey: "Enter",
  autoHeight: "auto",
} as const;
