import { format } from "@react-input/mask";
import {
  CONTENT_RULES,
  DEFAULT_PHONE_COUNTRY,
  DIAL_PREFIX,
  PAYLOAD_FORMATS,
  PHONE_COUNTRIES,
} from "@/constants";
import type { PhoneCountry, QrContent } from "@/types/qr";

/** Solo los dígitos de un número. */
export function phoneDigits(value: string): string {
  return value.replace(PAYLOAD_FORMATS.nonDigits, "");
}

/** Opciones de la máscara del número nacional de un país. */
export function phoneMaskOptions(country: PhoneCountry) {
  return { mask: PHONE_COUNTRIES[country].mask, replacement: CONTENT_RULES.phoneMaskReplacement };
}

/** Número nacional con el formato del país (recorta lo que sobre). */
export function formatPhone(value: string, country: PhoneCountry): string {
  return format(phoneDigits(value).slice(0, PHONE_COUNTRIES[country].digits), phoneMaskOptions(country));
}

/** Indicativo + número, solo dígitos (lo que usa wa.me). */
export function internationalDigits(content: QrContent): string {
  const digits = phoneDigits(content.whatsappNumber);
  return digits ? PHONE_COUNTRIES[content.whatsappCountry].dialCode + digits : "";
}

/** "+57 300 000 00 00" — para el historial. */
export function displayPhone(content: QrContent): string {
  const number = content.whatsappNumber.trim();
  return number ? `${DIAL_PREFIX}${PHONE_COUNTRIES[content.whatsappCountry].dialCode} ${number}` : "";
}

/**
 * Los códigos guardados antes de separar el indicativo traen todo en el número
 * ("+57 300 000 0000"). Se reconoce el país por el indicativo y se separa.
 */
export function migrateWhatsapp(content: QrContent): QrContent {
  if (content.whatsappCountry in PHONE_COUNTRIES) return content;
  const digits = phoneDigits(content.whatsappNumber);
  const countries = Object.keys(PHONE_COUNTRIES) as PhoneCountry[];
  const match = countries.find((country) => {
    const { dialCode, digits: length } = PHONE_COUNTRIES[country];
    return digits.startsWith(dialCode) && digits.length === dialCode.length + length;
  });
  const country = match ?? DEFAULT_PHONE_COUNTRY;
  const national = match ? digits.slice(PHONE_COUNTRIES[match].dialCode.length) : digits;
  return { ...content, whatsappCountry: country, whatsappNumber: formatPhone(national, country) };
}
