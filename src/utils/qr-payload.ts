import { CONTENT_TYPES, PAYLOAD_FORMATS as F, WIFI_SECURITY } from "@/constants";
import type { QrContent } from "@/types/qr";
import { displayPhone, internationalDigits } from "./phone";

function escapeWifi(value: string): string {
  return value.replace(F.wifiEscape, F.wifiEscapeReplacement);
}

function whatsappPayload(content: QrContent): string {
  const digits = internationalDigits(content);
  if (!digits) return "";
  const message = content.whatsappMessage.trim();
  return `${F.whatsappBase}${digits}${message ? F.whatsappText + encodeURIComponent(message) : ""}`;
}

function wifiPayload(content: QrContent): string {
  const ssid = content.wifiSsid.trim();
  if (!ssid) return "";
  const parts = [F.wifiType + content.wifiSecurity, F.wifiSsid + escapeWifi(ssid)];
  if (content.wifiSecurity !== WIFI_SECURITY.none) {
    parts.push(F.wifiPassword + escapeWifi(content.wifiPassword));
  }
  return F.wifiPrefix + parts.join(F.wifiSeparator) + F.wifiEnd;
}

/** Texto que se codifica en el QR según el tipo de contenido. Vacío si falta información. */
export function buildQrPayload(content: QrContent): string {
  switch (content.type) {
    case CONTENT_TYPES.whatsapp:
      return whatsappPayload(content);
    case CONTENT_TYPES.wifi:
      return wifiPayload(content);
    case CONTENT_TYPES.text:
      return content.text.trim();
    default:
      return content.url.trim();
  }
}

/** Resumen legible para el historial. */
export function summarizeContent(content: QrContent): string {
  switch (content.type) {
    case CONTENT_TYPES.whatsapp:
      return displayPhone(content);
    case CONTENT_TYPES.wifi:
      return content.wifiSsid.trim();
    case CONTENT_TYPES.text:
      return content.text.trim();
    default:
      return content.url.trim();
  }
}
