/* eslint-disable @next/next/no-img-element -- PNG generado en el navegador como data URL */
import { BUTTON_COLORS, BUTTON_SIZES, BUTTON_VARIANTS, EXPORT_TEXTS, SCROLL_BEHAVIOR } from "@/constants";
import { Button } from "@/components/ui";

interface MobileActionBarProps {
  previewSrc: string | null;
  ready: boolean;
  onDownload: () => void;
  onCopy: () => void;
}

/** `.mobile-bar` — barra fija inferior en teléfonos. */
export function MobileActionBar({ previewSrc, ready, onDownload, onCopy }: MobileActionBarProps) {
  return (
    <div className="mobile-bar">
      <button
        type="button"
        className="mobile-bar__thumb"
        aria-label={EXPORT_TEXTS.previewAria}
        onClick={() => window.scrollTo({ top: 0, behavior: SCROLL_BEHAVIOR })}
      >
        {previewSrc && <img src={previewSrc} alt="" />}
      </button>
      <Button
        size={BUTTON_SIZES.xl}
        color={BUTTON_COLORS.primary}
        icon="download"
        className="mobile-bar__main"
        aria-haspopup="dialog"
        onClick={onDownload}
        disabled={!ready}
      >
        {EXPORT_TEXTS.download}
      </Button>
      <Button
        size={BUTTON_SIZES.xl}
        variant={BUTTON_VARIANTS.outline}
        icon="copy"
        aria-label={EXPORT_TEXTS.copyImage}
        onClick={onCopy}
        disabled={!ready}
      >
        <span className="mobile-bar__copy-label">{EXPORT_TEXTS.copy}</span>
      </Button>
    </div>
  );
}
