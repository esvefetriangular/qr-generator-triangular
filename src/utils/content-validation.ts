import {
  CONTENT_RULES as R,
  CONTENT_STATES,
  CONTENT_TYPES,
  ISSUE_CODES,
  PAYLOAD_FORMATS,
  URL_RULES,
  URL_STATUS,
  VALIDATION_TEXTS as T,
  WIFI_SECURITY,
} from "@/constants";
import type { ContentField, ContentIssue, ContentValidation, FieldErrors, QrContent } from "@/types/qr";
import { validateUrl } from "./url";

interface Issues {
  empty: boolean;
  errors: ContentIssue[];
  warnings: ContentIssue[];
}

function linkIssues(content: QrContent, issues: Issues) {
  const url = content.url.trim();
  if (!url) {
    issues.empty = true;
    return;
  }
  const status = validateUrl(url);
  if (URL_RULES.whitespace.test(url)) {
    issues.errors.push({ field: "url", message: T.urlSpaces });
  } else if (status === URL_STATUS.missingProtocol) {
    const suggestion = URL_RULES.defaultProtocol + url.replace(R.leadingSlashes, "");
    issues.errors.push({ field: "url", message: T.urlProtocol(suggestion), code: ISSUE_CODES.missingProtocol });
  } else if (status !== URL_STATUS.valid) {
    issues.errors.push({ field: "url", message: T.urlDomain });
  } else {
    if (new URL(url).protocol === R.insecureProtocol) issues.warnings.push({ field: "url", message: T.urlHttp });
    if (url.length > R.urlLongWarning) issues.warnings.push({ field: "url", message: T.urlLong(url.length) });
  }
}

function whatsappIssues(content: QrContent, issues: Issues) {
  const number = content.whatsappNumber.trim();
  if (!number) {
    issues.empty = true;
  } else if (!R.phoneAllowed.test(number)) {
    issues.errors.push({ field: "whatsappNumber", message: T.phoneChars });
  } else if (!number.startsWith(R.phonePrefix)) {
    issues.errors.push({ field: "whatsappNumber", message: T.phonePrefix });
  } else {
    const digits = number.replace(PAYLOAD_FORMATS.nonDigits, "").length;
    if (digits < R.phoneMinDigits) issues.errors.push({ field: "whatsappNumber", message: T.phoneShort });
    else if (digits > R.phoneMaxDigits) issues.errors.push({ field: "whatsappNumber", message: T.phoneLong });
  }
  if (content.whatsappMessage.trim().length > R.messageLongWarning) {
    issues.warnings.push({ field: "whatsappMessage", message: T.messageLong });
  }
}

function wifiIssues(content: QrContent, issues: Issues) {
  const ssid = content.wifiSsid.trim();
  const password = content.wifiPassword;
  if (!ssid && !password) {
    issues.empty = true;
    return;
  }
  if (!ssid) issues.errors.push({ field: "wifiSsid", message: T.ssidEmpty });
  else if (ssid.length > R.ssidMaxLength) issues.errors.push({ field: "wifiSsid", message: T.ssidLong });

  if (content.wifiSecurity !== WIFI_SECURITY.none) {
    if (!password) issues.errors.push({ field: "wifiPassword", message: T.passwordEmpty });
    else if (content.wifiSecurity === WIFI_SECURITY.wpa && password.length < R.wpaMinPassword) {
      issues.errors.push({ field: "wifiPassword", message: T.passwordShort });
    }
  }
  if (content.wifiSecurity === WIFI_SECURITY.wep) {
    issues.warnings.push({ field: "wifiSecurity", message: T.wepOld });
  }
}

function textIssues(content: QrContent, issues: Issues) {
  const text = content.text.trim();
  if (!text) issues.empty = true;
  else if (text.length > R.textLongWarning) issues.warnings.push({ field: "text", message: T.textLong(text.length) });
}

const VALIDATORS = {
  [CONTENT_TYPES.link]: linkIssues,
  [CONTENT_TYPES.whatsapp]: whatsappIssues,
  [CONTENT_TYPES.wifi]: wifiIssues,
  [CONTENT_TYPES.text]: textIssues,
};

/**
 * Revisa el paso 1. Los errores impiden generar el código; los del campo que
 * se está escribiendo (`typingField`) esperan a que la persona termine.
 */
export function validateContent(content: QrContent, typingField: ContentField | null = null): ContentValidation {
  const issues: Issues = { empty: false, errors: [], warnings: [] };
  VALIDATORS[content.type](content, issues);

  const visibleErrors = issues.errors.filter((issue) => issue.field !== typingField);
  const state = issues.empty
    ? CONTENT_STATES.empty
    : visibleErrors.length
      ? CONTENT_STATES.error
      : issues.errors.length
        ? CONTENT_STATES.pending
        : CONTENT_STATES.ready;

  return { state, errors: issues.errors, visibleErrors, warnings: issues.warnings };
}

/** El código solo se genera si el contenido está completo y sin errores. */
export function canEncode(content: QrContent): boolean {
  return validateContent(content).state === CONTENT_STATES.ready;
}

/** Primer error visible de cada campo, para pintarlo bajo su control. */
export function fieldErrors(validation: ContentValidation): FieldErrors {
  const map: FieldErrors = {};
  validation.visibleErrors.forEach((issue) => {
    if (issue.field && !map[issue.field]) map[issue.field] = issue;
  });
  return map;
}
