import { BACKGROUND_MODES, INPUT_IDS, SECTION_TEXTS } from "@/constants";
import type { UpdateSetting } from "@/hooks";
import type { QrResult, QrSettings } from "@/types/qr";
import { FileNameField } from "../shared/FileNameField";
import { DesktopActions, type ExportActions } from "./DesktopActions";
import { DownloadOptions } from "./DownloadOptions";
import { QrPreview } from "./QrPreview";
import { QrStatusCard } from "./QrStatusCard";

interface PreviewPanelProps {
  settings: QrSettings;
  updateSetting: UpdateSetting;
  result: QrResult;
  fileName: string;
  actions: ExportActions;
}

/** `.preview-panel` — resultado listo para imprimir (fijo al hacer scroll en escritorio). */
export function PreviewPanel({ settings, updateSetting, result, fileName, actions }: PreviewPanelProps) {
  return (
    <section className="preview-panel" aria-label={SECTION_TEXTS.result}>
      <QrPreview src={result.pngUrl} dark={settings.background === BACKGROUND_MODES.dark} />
      <QrStatusCard status={result.status} />
      <div className="preview-panel__desktop">
        {/* El nombre va justo antes de descargar o copiar. */}
        <FileNameField
          id={INPUT_IDS.fileName}
          value={settings.fileName ?? fileName}
          onChange={(value) => updateSetting("fileName", value)}
          suffix
        />
        <DesktopActions actions={actions} />
        <DownloadOptions
          resolution={settings.resolution}
          onResolutionChange={(value) => updateSetting("resolution", value)}
        />
      </div>
    </section>
  );
}
