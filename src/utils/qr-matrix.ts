import qrcode from "qrcode-generator";
import { FINDER_SIZE, QR_ENGINE } from "@/constants";
import type { LogoHole, QrMatrix } from "@/types/qr";
import { toUtf8BinaryString } from "./encoding";

/** El contenido no cabe en un QR con corrección H. */
export class QrContentTooLongError extends Error {}

interface MatrixOptions {
  margin: number;
  /** Porcentaje del lado ocupado por el logo, o `null` si no hay logo. */
  logoPercent: number | null;
  /** Deja un módulo extra de aire alrededor del logo. */
  logoPadding: boolean;
}

/** Calcula el hueco central para que el logo quede exactamente centrado. */
function computeLogoHole(moduleCount: number, percent: number, padding: boolean): LogoHole {
  let size = Math.round(moduleCount * (percent / 100));
  if ((moduleCount - size) % 2) size += 1;
  const pad = padding ? 1 : 0;
  const start = (moduleCount - size) / 2 - pad;
  return { start, end: start + size + pad * 2, size };
}

export function isFinderModule(row: number, col: number, moduleCount: number): boolean {
  const far = moduleCount - FINDER_SIZE;
  return (
    (row < FINDER_SIZE && col < FINDER_SIZE) ||
    (row < FINDER_SIZE && col >= far) ||
    (row >= far && col < FINDER_SIZE)
  );
}

export function isInsideHole(row: number, col: number, hole: LogoHole | null): boolean {
  return Boolean(
    hole && row >= hole.start && row < hole.end && col >= hole.start && col < hole.end,
  );
}

/** Genera la matriz QR. Lanza `QrContentTooLongError` si el texto no cabe. */
export function buildQrMatrix(payload: string, options: MatrixOptions): QrMatrix {
  const qr = qrcode(QR_ENGINE.typeNumber, QR_ENGINE.errorCorrection);
  try {
    qr.addData(toUtf8BinaryString(payload));
    qr.make();
  } catch {
    throw new QrContentTooLongError();
  }

  const moduleCount = qr.getModuleCount();
  const hole =
    options.logoPercent === null
      ? null
      : computeLogoHole(moduleCount, options.logoPercent, options.logoPadding);

  return {
    isDark: (row, col) => qr.isDark(row, col),
    moduleCount,
    margin: options.margin,
    total: moduleCount + options.margin * 2,
    hole,
  };
}
