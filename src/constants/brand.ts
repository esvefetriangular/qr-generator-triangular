import { HEADER_TEXTS, STYLE_TEXTS } from "./texts";

export const BRAND_ASSETS = {
  logo: "/brand/triangular-logo.svg",
  ingenieriaApropiada: "/brand/ingenieria-apropiada.svg",
  grupoIa: "/brand/grupo-ia.svg",
  eurekia: "/brand/eurekia.svg",
  sapians: "/brand/sapians.svg",
  dominus: "/brand/dominus.svg",
  dominusPos: "/brand/dominus-pos.svg",
  dominusWeb: "/brand/dominus-web.svg",
  symbol: "/brand/triangular-symbol.svg",
  /** Versión en negro para el logo del QR. */
  symbolBlack: "/brand/triangular-symbol-black.svg",
  logoAlt: HEADER_TEXTS.logoAlt,
  symbolAlt: HEADER_TEXTS.symbolAlt,
} as const;

export const BACKGROUND_MODES = {
  white: "white",
  dark: "dark",
} as const;

export interface ColorTheme {
  id: (typeof BACKGROUND_MODES)[keyof typeof BACKGROUND_MODES];
  label: string;
  hint: string;
  background: string;
  foreground: string;
  /** Color del texto bajo el código. */
  caption: string;
}

/** Combinaciones de fondo y código disponibles. */
export const COLOR_THEMES: ReadonlyArray<ColorTheme> = [
  {
    id: BACKGROUND_MODES.white,
    label: STYLE_TEXTS.backgroundWhite,
    hint: STYLE_TEXTS.backgroundWhiteHint,
    background: "#FFFFFF",
    foreground: "#000000",
    caption: "#141414",
  },
  {
    id: BACKGROUND_MODES.dark,
    label: STYLE_TEXTS.backgroundDark,
    hint: STYLE_TEXTS.backgroundDarkHint,
    background: "#141414",
    foreground: "#FFFFFF",
    caption: "#FFFFFF",
  },
];

/** Monogramas de las marcas sin logo cargado todavía. */
export const MONOGRAM_STYLE = {
  size: 256,
  radius: 0.18,
  background: "#ffffff",
  border: "#c9c9d2",
  borderWidth: 6,
  text: "#3a3a42",
  fontScale: 0.34,
  fontWeight: 700,
} as const;

/** Color de la barra del navegador en móviles. */
export const THEME_COLOR = "#ffffff";
