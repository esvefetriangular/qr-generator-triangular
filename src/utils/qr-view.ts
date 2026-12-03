import { CHECK_TONES, CONTENT_STATES, EXPORT_TEXTS, MAIN_FIELDS, PREVIEW_TEXTS, STATUS_TEXTS, STATUS_TONES } from "@/constants";
import type { ContentField, ContentType, ContentValidation, QrResult, QrStatus } from "@/types/qr";
import { errorStatus, idleStatus } from "./qr-analysis";

export interface QrPlaceholder {
  tone: typeof STATUS_TONES.error | typeof STATUS_TONES.idle;
  title: string;
  message: string;
  /** Campo al que lleva "Ir al campo" (solo en error). */
  field: ContentField | null;
}

export interface QrView {
  status: QrStatus;
  /** En lugar del código cuando no se puede generar. */
  placeholder: QrPlaceholder | null;
  /** Por qué no se puede descargar todavía. */
  blockedNote: string | null;
  /** El paso 1 tiene un error a la vista. */
  contentError: boolean;
}

/** Une la validación del paso 1 con el resultado del código para pintar la vista previa. */
export function resolveQrView(type: ContentType, validation: ContentValidation, result: QrResult): QrView {
  const { state, visibleErrors, warnings } = validation;

  if (state === CONTENT_STATES.error) {
    const [first, ...rest] = visibleErrors;
    return {
      status: errorStatus(STATUS_TEXTS.fixContent, visibleErrors.map((issue) => issue.message)),
      placeholder: {
        tone: STATUS_TONES.error,
        title: PREVIEW_TEXTS.errorTitle,
        message: first.message + (rest.length ? PREVIEW_TEXTS.moreErrors(rest.length) : ""),
        field: first.field,
      },
      blockedNote: EXPORT_TEXTS.blockedByError,
      contentError: true,
    };
  }

  if (state === CONTENT_STATES.empty || state === CONTENT_STATES.pending) {
    const pending = state === CONTENT_STATES.pending;
    return {
      status: idleStatus(),
      placeholder: {
        tone: STATUS_TONES.idle,
        title: pending ? PREVIEW_TEXTS.pendingTitle : PREVIEW_TEXTS.emptyTitles[type],
        message: pending ? PREVIEW_TEXTS.pendingText : PREVIEW_TEXTS.emptyText,
        field: null,
      },
      blockedNote: EXPORT_TEXTS.blockedByEmpty,
      contentError: false,
    };
  }

  if (result.tooLong) {
    return {
      status: result.status,
      placeholder: {
        tone: STATUS_TONES.error,
        title: PREVIEW_TEXTS.errorTitle,
        message: STATUS_TEXTS.tooLong,
        field: MAIN_FIELDS[type],
      },
      blockedNote: EXPORT_TEXTS.blockedByError,
      contentError: true,
    };
  }

  // Listo: advertencias del contenido + revisión de legibilidad del código.
  const checks = [...warnings.map((issue) => ({ tone: CHECK_TONES.warn, text: issue.message })), ...result.status.checks];
  const warningCount = checks.filter((check) => check.tone === CHECK_TONES.warn).length;
  return {
    status: {
      tone: warningCount ? STATUS_TONES.warn : STATUS_TONES.ok,
      title: warningCount ? STATUS_TEXTS.readyWithWarnings(warningCount) : STATUS_TEXTS.ready,
      checks,
    },
    placeholder: null,
    blockedNote: null,
    contentError: false,
  };
}
