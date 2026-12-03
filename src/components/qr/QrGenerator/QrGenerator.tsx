"use client";

import { useCallback, useMemo, useState } from "react";
import {
  BACKGROUND_MODES,
  CONTENT_TYPE_KEY,
  CUSTOM_LOGO_ID,
  FIELD_INPUT_IDS,
  SECTION_TEXTS,
  STEP_TARGET_IDS,
  STEPS_NAV_ID,
  TOAST_TEXTS,
} from "@/constants";
import { AppFooter, AppHeader, PageIntro } from "@/components/layout";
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
  useStepTracker,
  useToast,
  useTypingField,
  type UpdateContent,
} from "@/hooks";
import { cn, fieldErrors, focusFieldById, resolveQrView, validateContent } from "@/utils";
import { ContentSection } from "../ContentSection/ContentSection";
import { DownloadSheet } from "../DownloadSheet/DownloadSheet";
import { HistoryDrawer } from "../HistoryDrawer/HistoryDrawer";
import { LogoSection } from "../LogoSection/LogoSection";
import { MobileActionBar } from "../MobileActionBar/MobileActionBar";
import { PreviewPanel } from "../PreviewPanel/PreviewPanel";
import { StepsNav } from "../StepsNav/StepsNav";
import { StyleSection } from "../StyleSection/StyleSection";

/** Contenedor: conecta estado, logos, exportación e historial con la interfaz. */
export function QrGenerator() {
  const fontsReady = useFontsReady();
  const { hidden: headerHidden, atTop } = useHideOnScroll();
  const { settings, updateSetting, updateContent, replaceSettings } = useQrSettings();
  const { custom, error: logoError, loadFile, setCustomFromSource, getLogo } = useLogos(fontsReady);
  const history = useHistory();
  const { toast, show: notify, dismiss } = useToast();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  const logo = getLogo(settings.logoId);
  const result = useQrCode(settings, logo, fontsReady);

  // Paso 1: los errores del campo que se escribe esperan a la pausa (o al salir del campo).
  const typing = useTypingField();
  const { mark: markTyping, end: endTyping } = typing;
  const handleContent = useCallback<UpdateContent>(
    (key, value) => {
      updateContent(key, value);
      if (key === CONTENT_TYPE_KEY) endTyping();
      else markTyping(key as Exclude<typeof key, typeof CONTENT_TYPE_KEY>);
    },
    [updateContent, markTyping, endTyping],
  );
  const validation = useMemo(() => validateContent(settings.content, typing.field), [settings.content, typing.field]);
  const view = resolveQrView(settings.content.type, validation, result);
  const focusErrorField = useCallback(() => {
    const field = view.placeholder?.field;
    if (field) focusFieldById(FIELD_INPUT_IDS[field]);
  }, [view.placeholder?.field]);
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

  // En móvil el bloque de descarga está oculto: el paso 4 abre la hoja de descarga.
  const openSheet = useCallback(() => setSheetOpen(true), []);
  const steps = useStepTracker({ targetIds: STEP_TARGET_IDS, navId: STEPS_NAV_ID, onHiddenTarget: openSheet });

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
        raised={!atTop}
      />
      <PageIntro />
      <StepsNav
        active={steps.active}
        stuck={steps.stuck}
        contentError={view.contentError}
        onSelect={steps.goTo}
      />

      <main className="app__main">
        <div className="workbench">
          <section className="workbench__controls" aria-label={SECTION_TEXTS.options}>
            <ContentSection
              content={settings.content}
              updateContent={handleContent}
              errors={fieldErrors(validation)}
              onFieldBlur={endTyping}
            />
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
            view={view}
            fileName={exporter.fileName}
            actions={exporter}
            onFixField={focusErrorField}
          />
        </div>
      </main>

      <AppFooter />

      <MobileActionBar
        previewSrc={result.pngUrl}
        ready={exporter.ready}
        onDownload={openSheet}
        onCopy={exporter.copyImage}
      />

      <DownloadSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        previewSrc={result.pngUrl}
        dark={settings.background === BACKGROUND_MODES.dark}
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
