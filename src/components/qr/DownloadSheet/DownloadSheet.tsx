import { BUTTON_VARIANTS, EXPORT_TEXTS, INPUT_IDS, SIDES } from "@/constants";
import { Button, Icon, Sheet } from "@/components/ui";
import { cn } from "@/utils";
import { FileNameField } from "../shared/FileNameField";
import { ResolutionPicker } from "../shared/ResolutionPicker";
import type { ExportActions } from "../PreviewPanel/DesktopActions";

interface DownloadSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  resolution: number;
  fileName: string;
  onResolutionChange: (value: number) => void;
  onFileNameChange: (value: string) => void;
  actions: ExportActions;
}

interface BigActionProps {
  title: string;
  hint: string;
  primary?: boolean;
  onClick: () => void;
}

/** `.big-action` — botón de dos líneas de la hoja de descarga. */
function BigAction({ title, hint, primary = false, onClick }: BigActionProps) {
  return (
    <button type="button" className={cn("big-action", primary && "primary")} onClick={onClick}>
      <Icon name="download" size={20} strokeWidth={2.2} />
      <span className="big-action__text">
        {title}
        <span className="big-action__hint">{hint}</span>
      </span>
    </button>
  );
}

/** Hoja inferior de descarga en teléfonos. */
export function DownloadSheet({
  open,
  onOpenChange,
  resolution,
  fileName,
  onResolutionChange,
  onFileNameChange,
  actions,
}: DownloadSheetProps) {
  const run = (action: () => void) => () => {
    onOpenChange(false);
    action();
  };

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      side={SIDES.bottom}
      title={EXPORT_TEXTS.sheetTitle}
      ariaLabel={EXPORT_TEXTS.sheetAria}
    >
      <FileNameField id={INPUT_IDS.sheetFileName} value={fileName} onChange={onFileNameChange} />
      <ResolutionPicker value={resolution} onChange={onResolutionChange} />
      <BigAction primary title={EXPORT_TEXTS.downloadPng} hint={EXPORT_TEXTS.pngHint} onClick={run(actions.downloadPng)} />
      <BigAction title={EXPORT_TEXTS.downloadSvg} hint={EXPORT_TEXTS.svgHint} onClick={run(actions.downloadSvg)} />
      <Button variant={BUTTON_VARIANTS.soft} icon="code" block onClick={run(actions.copySvg)}>
        {EXPORT_TEXTS.copySvg}
      </Button>
    </Sheet>
  );
}
