"use client";

import { useCallback, useState } from "react";
import { CUSTOM_LOGO_ID, SECTION_TEXTS, TOAST_TEXTS } from "@/constants";
import { AppFooter, AppHeader } from "@/components/layout";
import { Toast } from "@/components/ui";
import {
  useFontsReady,
  useHideOnScroll,
  useHistory,
  useHistoryActions,
  useLogos,
  usePasteImage,
  useQrCode,
  useQrExport,
  useQrSettings,
  useToast,
} from "@/hooks";
import { cn } from "@/utils";
import { ContentSection } from "../ContentSection/ContentSection";
import { DownloadSheet } from "../DownloadSheet/DownloadSheet";
import { HistoryDrawer } from "../HistoryDrawer/HistoryDrawer";
import { LogoSection } from "../LogoSection/LogoSection";
import { MobileActionBar } from "../MobileActionBar/MobileActionBar";
import { PreviewPanel } from "../PreviewPanel/PreviewPanel";
import { StyleSection } from "../StyleSection/StyleSection";

/** Contenedor: conecta estado, logos, exportación e historial con la interfaz. */
export function QrGenerator() {
  const fontsReady = useFontsReady();
  const headerHidden = useHideOnScroll();
  const { settings, updateSetting, updateContent, replaceSettings } = useQrSettings();
  const { custom, error: logoError, loadFile, setCustomFromSource, getLogo } = useLogos(fontsReady);
  const history = useHistory();
  const { toast, show: notify, dismiss } = useToast();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  const logo = getLogo(settings.logoId);
  const result = useQrCode(settings, logo, fontsReady);
  const exporter = useQrExport({ settings, logo, result, saveToHistory: history.add, notify });
  const historyActions = useHistoryActions({
    getLogo,
    restoreCustomLogo: setCustomFromSource,
    replaceSettings,
    notify,
  });

  const handleLogoFile = useCallback(
    async (file: File | undefined) => {
      if (await loadFile(file)) {
        updateSetting("logoId", CUSTOM_LOGO_ID);
        updateSetting("showLogo", true);
      }
    },
    [loadFile, updateSetting],
  );
  usePasteImage(handleLogoFile);

  const openHistory = useCallback(() => {
    dismiss();
    setSheetOpen(false);
    setHistoryOpen(true);
  }, [dismiss]);

  return (
    <div className={cn("app", headerHidden && "header-hidden")}>
      <AppHeader
        historyCount={history.entries.length}
        onOpenHistory={openHistory}
        hidden={headerHidden}
      />

      <main className="app__main">
        <div className="workbench">
          <section className="workbench__controls" aria-label={SECTION_TEXTS.options}>
            <ContentSection content={settings.content} updateContent={updateContent} />
            <LogoSection
              settings={settings}
              updateSetting={updateSetting}
              custom={custom}
              error={logoError}
              onFile={handleLogoFile}
            />
            <StyleSection settings={settings} updateSetting={updateSetting} />
          </section>
          <PreviewPanel
            settings={settings}
            updateSetting={updateSetting}
            result={result}
            fileName={exporter.fileName}
            actions={exporter}
          />
        </div>
      </main>

      <AppFooter />

      <MobileActionBar
        previewSrc={result.pngUrl}
        ready={exporter.ready}
        onDownload={() => setSheetOpen(true)}
        onCopy={exporter.copyImage}
      />

      <DownloadSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        resolution={settings.resolution}
        fileName={settings.fileName ?? exporter.fileName}
        onResolutionChange={(value) => updateSetting("resolution", value)}
        onFileNameChange={(value) => updateSetting("fileName", value)}
        actions={exporter}
      />

      <HistoryDrawer
        open={historyOpen}
        onOpenChange={setHistoryOpen}
        entries={history.entries}
        onOpenEntry={historyActions.open}
        onDownloadEntry={historyActions.download}
        onRemoveEntry={history.remove}
        onClear={history.clear}
      />

      <Toast
        toastKey={toast?.id ?? null}
        message={toast?.message ?? null}
        actionLabel={TOAST_TEXTS.view}
        onAction={openHistory}
        onDismiss={dismiss}
      />
    </div>
  );
}
