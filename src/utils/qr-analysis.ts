import { CHECK_TONES, READABILITY, STATUS_TEXTS, STATUS_TONES } from "@/constants";
import type { QrCheck, QrColors, QrMatrix, QrStatus } from "@/types/qr";
import { contrastRatio } from "./color";
import { formatDecimal } from "./format";

interface AnalysisInput {
  matrix: QrMatrix;
  colors: QrColors;
  hasLogo: boolean;
  /** Código claro sobre fondo oscuro (invertido). */
  darkBackground: boolean;
}

/** Revisa la legibilidad y arma la lista de "Detalles". */
export function analyzeQr({ matrix, colors, hasLogo, darkBackground }: AnalysisInput): QrStatus {
  const { hole, moduleCount, margin } = matrix;
  const holeSide = hasLogo && hole ? hole.end - hole.start : 0;
  const coverage = (holeSide * holeSide) / (moduleCount * moduleCount);
  const contrast = contrastRatio(colors.foreground, colors.background);

  const info: QrCheck[] = [
    {
      tone: CHECK_TONES.info,
      text: STATUS_TEXTS.contrast(formatDecimal(contrast), formatDecimal(READABILITY.minContrast)),
    },
    ...(hasLogo
      ? [{
          tone: CHECK_TONES.info,
          text: STATUS_TEXTS.logoCoverage(
            formatDecimal(coverage * 100),
            formatDecimal(READABILITY.maxLogoArea * 100),
          ),
        }]
      : []),
    { tone: CHECK_TONES.info, text: STATUS_TEXTS.margin(margin) },
  ];

  const warnings: Array<{ title: string; text: string }> = [];
  if (darkBackground) {
    warnings.push({ title: STATUS_TEXTS.darkTitle, text: STATUS_TEXTS.darkBackground });
  }
  if (contrast < READABILITY.minContrast) {
    warnings.push({ title: STATUS_TEXTS.contrastTitle, text: STATUS_TEXTS.lowContrast });
  }
  if (coverage > READABILITY.maxLogoArea) {
    warnings.push({ title: STATUS_TEXTS.logoTitle, text: STATUS_TEXTS.logoTooBig });
  }

  return {
    tone: warnings.length ? STATUS_TONES.warn : STATUS_TONES.ok,
    title: warnings[0]?.title ?? STATUS_TEXTS.ready,
    checks: [...info, ...warnings.map((w) => ({ tone: CHECK_TONES.warn, text: w.text }))],
  };
}

/** Sin código todavía: falta contenido o se está escribiendo. */
export function idleStatus(): QrStatus {
  return { tone: STATUS_TONES.idle, title: STATUS_TEXTS.waiting, checks: [] };
}

/** El contenido no sirve: no se genera el código. */
export function errorStatus(title: string, messages: string[]): QrStatus {
  return { tone: STATUS_TONES.error, title, checks: messages.map((text) => ({ tone: CHECK_TONES.error, text })) };
}
