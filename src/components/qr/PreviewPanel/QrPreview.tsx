/* eslint-disable @next/next/no-img-element -- PNG generado en el navegador como data URL */
import { INPUT_IDS, PREVIEW_TEXTS } from "@/constants";
import { cn } from "@/utils";

interface QrPreviewProps {
  src: string | null;
  /** `.qr-card.dark` para el tema de fondo oscuro. */
  dark: boolean;
}

/** `.qr-stage` + `.qr-card` — el código tal como se exporta. */
export function QrPreview({ src, dark }: QrPreviewProps) {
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
