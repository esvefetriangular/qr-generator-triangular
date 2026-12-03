import { URL_RULES as R, URL_STATUS } from "@/constants";

export type UrlStatus = (typeof URL_STATUS)[keyof typeof URL_STATUS];

function isWebUrl(value: string): boolean {
  try {
    const url = new URL(value);
    const host = url.hostname;
    const hostOk = R.domain.test(host) || R.ipv4.test(host) || host === R.localhost;
    return (R.protocols as ReadonlyArray<string>).includes(url.protocol) && hostOk;
  } catch {
    return false;
  }
}

/** Revisa si el texto es una dirección web que se abrirá al escanear el QR. */
export function validateUrl(raw: string): UrlStatus {
  const value = raw.trim();
  if (!value) return URL_STATUS.empty;
  if (R.whitespace.test(value)) return URL_STATUS.invalid;
  if (isWebUrl(value)) return URL_STATUS.valid;
  // "iapropiada.com" → le falta el protocolo, pero con él sería válido.
  if (!R.scheme.test(value) && isWebUrl(R.defaultProtocol + value)) return URL_STATUS.missingProtocol;
  return URL_STATUS.invalid;
}

/** Antepone `https://` a un enlace que no tiene protocolo. */
export function withDefaultProtocol(raw: string): string {
  return R.defaultProtocol + raw.trim();
}
