import { BACKGROUND_MODES, COLOR_THEMES, MIME_TYPES, STATUS_TEXTS } from "@/constants";
import type { LogoAsset } from "@/types/logo";
import type { QrColors, QrResult, QrSettings } from "@/types/qr";
import { canEncode } from "./content-validation";
import { analyzeQr, errorStatus, idleStatus } from "./qr-analysis";
import { renderQrToCanvas } from "./qr-canvas";
import { buildQrMatrix, QrContentTooLongError } from "./qr-matrix";
import { buildQrPayload } from "./qr-payload";
import { buildQrScene } from "./qr-scene";
import { renderQrToSvg } from "./qr-svg";
import { getFontFamily } from "./fonts";

const EMPTY_RENDER = { canvas: null, pngUrl: null, svg: "" };

/** Colores del tema de fondo elegido (blanco por defecto, también para historiales antiguos). */
export function resolveColors(settings: QrSettings): QrColors {
  const theme = COLOR_THEMES.find((item) => item.id === settings.background) ?? COLOR_THEMES[0];
  return { foreground: theme.foreground, background: theme.background, caption: theme.caption };
}

interface GenerateOptions {
  /** Ancho en píxeles (por defecto, la resolución elegida). */
  width?: number;
  /** Si es `false` solo se calcula el SVG y el estado (útil en el servidor). */
  rasterize?: boolean;
}

/** Pipeline completo: contenido → matriz → escena → PNG + SVG + estado. */
export function generateQr(
  settings: QrSettings,
  logo: LogoAsset | null,
  { width = settings.resolution, rasterize = true }: GenerateOptions = {},
): QrResult {
  // Con el paso 1 incompleto o con errores no se genera un código que no funcionaría.
  const payload = canEncode(settings.content) ? buildQrPayload(settings.content) : "";
  if (!payload) {
    return { ...EMPTY_RENDER, status: idleStatus(), tooLong: false };
  }

  const activeLogo = settings.showLogo ? logo : null;
  const caption = settings.showCaption ? settings.caption.trim() || null : null;
  const colors = resolveColors(settings);

  let matrix;
  try {
    matrix = buildQrMatrix(payload, {
      margin: settings.margin,
      logoPercent: activeLogo ? settings.logoSize : null,
      logoPadding: settings.logoBackground,
    });
  } catch (error) {
    if (error instanceof QrContentTooLongError) {
      return { ...EMPTY_RENDER, status: errorStatus(STATUS_TEXTS.tooLongTitle, [STATUS_TEXTS.tooLong]), tooLong: true };
    }
    throw error;
  }

  const scene = buildQrScene(matrix, {
    style: settings.moduleStyle,
    logoAspectRatio: activeLogo ? activeLogo.image.width / activeLogo.image.height : null,
    logoBackground: settings.logoBackground,
    caption,
  });
  // Los logos de marca toman el color del código: negro en fondo blanco, blanco en fondo oscuro.
  const logoTint = activeLogo?.monochrome ? colors.foreground : null;
  const canvas = rasterize
    ? renderQrToCanvas(scene, width, colors, activeLogo?.image ?? null, logoTint)
    : null;

  return {
    canvas,
    pngUrl: canvas?.toDataURL(MIME_TYPES.png) ?? null,
    svg: renderQrToSvg(scene, width, colors, activeLogo?.src ?? null, getFontFamily("heading"), logoTint),
    tooLong: false,
    status: analyzeQr({
      matrix,
      colors,
      hasLogo: Boolean(activeLogo),
      darkBackground: settings.background === BACKGROUND_MODES.dark,
    }),
  };
}
