import { CONTENT_TEXTS } from "./texts";
import type { IconName } from "./icons";
import type { ContentType, QrContent, SelectOption, WifiSecurity } from "@/types/qr";

export const CONTENT_TYPES = {
  link: "link",
  whatsapp: "whatsapp",
  wifi: "wifi",
  text: "text",
} as const;

export interface ContentTypeDef {
  value: ContentType;
  label: string;
  icon: IconName;
  what: string;
  use: string;
}

export const CONTENT_TYPE_OPTIONS: ReadonlyArray<ContentTypeDef> = [
  { value: CONTENT_TYPES.link, label: CONTENT_TEXTS.tabs.link, icon: "link", ...CONTENT_TEXTS.help.link },
  { value: CONTENT_TYPES.whatsapp, label: CONTENT_TEXTS.tabs.whatsapp, icon: "whatsapp", ...CONTENT_TEXTS.help.whatsapp },
  { value: CONTENT_TYPES.wifi, label: CONTENT_TEXTS.tabs.wifi, icon: "wifi", ...CONTENT_TEXTS.help.wifi },
  { value: CONTENT_TYPES.text, label: CONTENT_TEXTS.tabs.text, icon: "text", ...CONTENT_TEXTS.help.text },
];

export const WIFI_SECURITY = {
  wpa: "WPA",
  wep: "WEP",
  none: "nopass",
} as const;

export const WIFI_SECURITY_OPTIONS: ReadonlyArray<SelectOption<WifiSecurity>> = [
  { value: WIFI_SECURITY.wpa, label: CONTENT_TEXTS.wifiSecurityOptions.wpa },
  { value: WIFI_SECURITY.wep, label: CONTENT_TEXTS.wifiSecurityOptions.wep },
  { value: WIFI_SECURITY.none, label: CONTENT_TEXTS.wifiSecurityOptions.none },
];

export const DEFAULT_CONTENT: QrContent = {
  type: CONTENT_TYPES.link,
  url: "https://iapropiada.com/",
  whatsappNumber: "+57 300 000 0000",
  whatsappMessage: "Hola, quiero más información",
  wifiSsid: "IASAS",
  wifiPassword: "",
  wifiSecurity: WIFI_SECURITY.wpa,
  text: "Tecnología que conecta, tecnología con sentido",
};

/** Formatos estándar que entienden las cámaras de los celulares. */
export const PAYLOAD_FORMATS = {
  whatsappBase: "https://wa.me/",
  whatsappText: "?text=",
  wifiPrefix: "WIFI:",
  wifiType: "T:",
  wifiSsid: "S:",
  wifiPassword: "P:",
  wifiSeparator: ";",
  wifiEnd: ";;",
  /** Caracteres que hay que escapar dentro de un campo Wi‑Fi. */
  wifiEscape: /([\\;,:"])/g,
  wifiEscapeReplacement: "\\$1",
  nonDigits: /\D/g,
} as const;

export const INPUT_IDS = {
  url: "qr-url",
  whatsappNumber: "qr-whatsapp-number",
  whatsappMessage: "qr-whatsapp-message",
  wifiSsid: "qr-wifi-ssid",
  wifiPassword: "qr-wifi-password",
  wifiSecurity: "qr-wifi-security",
  text: "qr-text",
  logoFile: "qr-logo-file",
  logoSize: "qr-logo-size",
  logoSizeHint: "qr-logo-size-hint",
  margin: "qr-margin",
  caption: "qr-caption",
  fileName: "qr-file-name",
  sheetFileName: "qr-sheet-file-name",
  checks: "qr-checks",
  preview: "qr-preview",
  downloadOptions: "qr-download-options",
} as const;
