import { BUTTON_COLORS, BUTTON_SIZES, BUTTON_VARIANTS, EXPORT_TEXTS } from "@/constants";
import { Button } from "@/components/ui";

export interface ExportActions {
  ready: boolean;
  downloadPng: () => void;
  downloadSvg: () => void;
  copyImage: () => void;
  copySvg: () => void;
}

/** `.action-grid` — descargar y copiar (escritorio y tableta). */
export function DesktopActions({ actions }: { actions: ExportActions }) {
  const disabled = !actions.ready;
  return (
    <div className="action-grid">
      <Button
        size={BUTTON_SIZES.lg}
        color={BUTTON_COLORS.primary}
        icon="download"
        onClick={actions.downloadPng}
        disabled={disabled}
      >
        {EXPORT_TEXTS.downloadPng}
      </Button>
      <Button
        size={BUTTON_SIZES.lg}
        variant={BUTTON_VARIANTS.outline}
        icon="download"
        onClick={actions.downloadSvg}
        disabled={disabled}
      >
        {EXPORT_TEXTS.downloadSvg}
      </Button>
      <Button variant={BUTTON_VARIANTS.soft} icon="copy" onClick={actions.copyImage} disabled={disabled}>
        {EXPORT_TEXTS.copyImage}
      </Button>
      <Button variant={BUTTON_VARIANTS.soft} icon="code" onClick={actions.copySvg} disabled={disabled}>
        {EXPORT_TEXTS.copySvg}
      </Button>
    </div>
  );
}
