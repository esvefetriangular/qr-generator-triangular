/* eslint-disable @next/next/no-img-element -- PNG generado en el navegador como data URL */
import { BUTTON_COLORS, BUTTON_SIZES, BUTTON_VARIANTS, INPUT_IDS, PREVIEW_TEXTS, STATUS_TONES } from "@/constants";
import { Button, Icon } from "@/components/ui";
import type { QrPlaceholder } from "@/utils";
import { cn } from "@/utils";

interface QrPreviewProps {
  src: string | null;
  /** `.qr-card.dark` para el tema de fondo oscuro. */
  dark: boolean;
  /** En lugar del código: por qué todavía no hay uno. */
  placeholder: QrPlaceholder | null;
  /** "Ir al campo" del error. */
  onFixField: () => void;
}

/** `.qr-stage` + `.qr-card` — el código tal como se exporta (o el aviso de por qué no hay). */
export function QrPreview({ src, dark, placeholder, onFixField }: QrPreviewProps) {
  if (placeholder) {
    const isError = placeholder.tone === STATUS_TONES.error;
    return (
      <div className="qr-stage" id={INPUT_IDS.preview}>
        <div className={cn("qr-empty", placeholder.tone)} role={isError ? "alert" : undefined}>
          <Icon name={isError ? "warn" : "qr"} size={isError ? 32 : 40} strokeWidth={1.6} className="qr-empty__icon" />
          <p className="qr-empty__title">{placeholder.title}</p>
          <p className="qr-empty__text">{placeholder.message}</p>
          {isError && placeholder.field && (
            <Button
              size={BUTTON_SIZES.sm}
              variant={BUTTON_VARIANTS.solid}
              color={BUTTON_COLORS.danger}
              className="qr-empty__action"
              onClick={onFixField}
            >
              {PREVIEW_TEXTS.fixField}
              <Icon name="arrowRight" size={16} className="button__icon" />
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="qr-stage" id={INPUT_IDS.preview}>
      <div className={cn("qr-card", dark && "dark")}>
        {src ? (
          <img className="qr-card__image" src={src} alt={PREVIEW_TEXTS.imageAlt} />
        ) : (
          <div className="qr-card__placeholder" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}
