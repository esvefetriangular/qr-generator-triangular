import { BACKGROUND_MODES, INPUT_IDS, SECTION_TEXTS, STEP_TARGET_IDS } from "@/constants";
import type { UpdateSetting } from "@/hooks";
import type { QrResult, QrSettings } from "@/types/qr";
import type { QrView } from "@/utils";
import { FileNameField } from "../shared/FileNameField";
import { DesktopActions, type ExportActions } from "./DesktopActions";
import { DownloadOptions } from "./DownloadOptions";
import { QrPreview } from "./QrPreview";
import { QrStatusCard } from "./QrStatusCard";

interface PreviewPanelProps {
  settings: QrSettings;
  updateSetting: UpdateSetting;
  result: QrResult;
  view: QrView;
  fileName: string;
  actions: ExportActions;
  onFixField: () => void;
}

/** `.preview-panel` — resultado listo para imprimir (fijo al hacer scroll en escritorio). */
export function PreviewPanel({
  settings,
  updateSetting,
  result,
  view,
  fileName,
  actions,
  onFixField,
}: PreviewPanelProps) {
  return (
    <section className="preview-panel" aria-label={SECTION_TEXTS.result}>
      <QrPreview
        src={result.pngUrl}
        dark={settings.background === BACKGROUND_MODES.dark}
        placeholder={view.placeholder}
        onFixField={onFixField}
      />
      <QrStatusCard status={view.status} />
      {/* Destino del paso 4 en escritorio; en móvil está oculto y el paso abre la hoja de descarga. */}
      <div className="preview-panel__desktop" id={STEP_TARGET_IDS[3]} tabIndex={-1}>
        {/* El nombre va justo antes de descargar o copiar. */}
        <FileNameField
          id={INPUT_IDS.fileName}
          value={settings.fileName ?? fileName}
          onChange={(value) => updateSetting("fileName", value)}
          suffix
        />
        {view.blockedNote && (
          <p className="preview-panel__blocked" role="status">
            {view.blockedNote}
          </p>
        )}
        <DesktopActions actions={actions} />
        <DownloadOptions
          resolution={settings.resolution}
          onResolutionChange={(value) => updateSetting("resolution", value)}
        />
      </div>
    </section>
  );
}
