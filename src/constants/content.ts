import { CONTENT_TEXTS, COUNTRY_TEXTS } from "./texts";
import type { IconName } from "./icons";
import type { ContentField, ContentType, PhoneCountry, QrContent, SelectOption, WifiSecurity } from "@/types/qr";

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

/**
 * Países del indicativo de WhatsApp (código ISO = bandera). `digits` es el largo
 * del número nacional y `mask` su formato (@react-input/mask, "_" = dígito).
 */
export const PHONE_COUNTRIES = {
  CO: { dialCode: "57", digits: 10, mask: "___ ___ __ __" },
  DO: { dialCode: "1", digits: 10, mask: "___ ___ __ __" },
  PA: { dialCode: "507", digits: 8, mask: "____ ____" },
  GT: { dialCode: "502", digits: 8, mask: "____ ____" },
} as const;

export const DEFAULT_PHONE_COUNTRY = "CO" satisfies keyof typeof PHONE_COUNTRIES;

/** Orden del selector: Colombia primero. */
export const PHONE_COUNTRY_OPTIONS: ReadonlyArray<SelectOption<PhoneCountry>> = (
  ["CO", "DO", "PA", "GT"] as const
).map((value) => ({ value, label: COUNTRY_TEXTS[value] }));

export const DIAL_PREFIX = "+";

export const DEFAULT_CONTENT: QrContent = {
  type: CONTENT_TYPES.link,
  url: "https://iapropiada.com/",
  whatsappCountry: DEFAULT_PHONE_COUNTRY,
  whatsappNumber: "300 000 00 00",
  whatsappMessage: "Hola, quiero más información",
  wifiSsid: "IASAS",
  wifiPassword: "12345678",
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

/** Clave del tipo dentro de `QrContent` (el resto son campos). */
export const CONTENT_TYPE_KEY = "type";

/** Sufijo del mensaje de error de un campo (`aria-describedby`). */
export const FIELD_ERROR_SUFFIX = "-error";

export const INPUT_IDS = {
  url: "qr-url",
  whatsappCountry: "qr-whatsapp-country",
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

/** Destino de cada paso de la barra (en orden): las tarjetas y el bloque de descarga. */
export const STEP_TARGET_IDS = ["paso-contenido", "paso-logo", "paso-estilo", "paso-descarga"] as const;

export const STEPS_NAV_ID = "pasos";

/** Control de cada campo del paso 1 (para llevar el foco al que tiene el error). */
export const FIELD_INPUT_IDS = {
  url: INPUT_IDS.url,
  whatsappCountry: INPUT_IDS.whatsappCountry,
  whatsappNumber: INPUT_IDS.whatsappNumber,
  whatsappMessage: INPUT_IDS.whatsappMessage,
  wifiSsid: INPUT_IDS.wifiSsid,
  wifiPassword: INPUT_IDS.wifiPassword,
  wifiSecurity: INPUT_IDS.wifiSecurity,
  text: INPUT_IDS.text,
} as const satisfies Record<ContentField, string>;

/** Campo principal de cada tipo (destino de "Ir al campo" cuando el contenido no cabe). */
export const MAIN_FIELDS = {
  link: "url",
  whatsapp: "whatsappNumber",
  wifi: "wifiSsid",
  text: "text",
} as const satisfies Record<ContentType, ContentField>;
