"use client";

import { useCallback } from "react";
import { BACKGROUND_MODES, COLOR_THEMES, FILE_EXTENSIONS, MIME_TYPES, TOAST_TEXTS } from "@/constants";
import type { HistoryEntry } from "@/types/history";
import type { LogoAsset } from "@/types/logo";
import type { QrSettings } from "@/types/qr";
import { canvasToBlob, downloadBlob, generateQr, loadLogoFromSource, migrateWhatsapp } from "@/utils";

interface HistoryActionDeps {
  getLogo: (id: string) => LogoAsset | null;
  restoreCustomLogo: (name: string, src: string) => Promise<boolean>;
  replaceSettings: (settings: QrSettings) => void;
  notify: (message: string) => void;
}

/** Adapta entradas guardadas con versiones anteriores (p. ej. fondo transparente). */
function normalizeSettings(settings: QrSettings): QrSettings {
  const validBackground = COLOR_THEMES.some((theme) => theme.id === settings.background);
  const content = migrateWhatsapp(settings.content);
  return { ...settings, content, background: validBackground ? settings.background : BACKGROUND_MODES.white };
}

/** Abrir un código guardado para editarlo, o volver a descargarlo. */
export function useHistoryActions({
  getLogo,
  restoreCustomLogo,
  replaceSettings,
  notify,
}: HistoryActionDeps) {
  const open = useCallback(
    async (entry: HistoryEntry) => {
      if (entry.customLogo) await restoreCustomLogo(entry.customLogo.name, entry.customLogo.src);
      replaceSettings(normalizeSettings(entry.settings));
    },
    [restoreCustomLogo, replaceSettings],
  );

  const download = useCallback(
    async (entry: HistoryEntry) => {
      const logo = entry.customLogo
        ? await loadLogoFromSource(entry.settings.logoId, entry.customLogo.name, entry.customLogo.src)
        : getLogo(entry.settings.logoId);
      const { canvas } = generateQr(normalizeSettings(entry.settings), logo);
      if (!canvas) return;
      const file = entry.name + FILE_EXTENSIONS.png;
      downloadBlob(await canvasToBlob(canvas, MIME_TYPES.png), file);
      notify(TOAST_TEXTS.downloadedOnly(file));
    },
    [getLogo, notify],
  );

  return { open, download };
}
