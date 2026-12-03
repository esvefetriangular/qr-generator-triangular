"use client";

import { useCallback } from "react";
import {
  FILE_EXTENSIONS,
  FILE_NAME,
  HISTORY,
  MIME_TYPES,
  TOAST_TEXTS,
} from "@/constants";
import type { HistoryEntry } from "@/types/history";
import type { LogoAsset } from "@/types/logo";
import type { QrResult, QrSettings } from "@/types/qr";
import {
  canvasToBlob,
  copyPngImage,
  copyText,
  downloadBlob,
  generateQr,
  sanitizeFileName,
  summarizeContent,
} from "@/utils";

/** Nombre del archivo sin extensión: el que escribió el usuario o `qr-<logo>`. */
export function resolveFileName(settings: QrSettings): string {
  const custom = settings.fileName ? sanitizeFileName(settings.fileName) : "";
  return custom || FILE_NAME.prefix + settings.logoId;
}

/** Crea la entrada de historial con su miniatura. */
export function createHistoryEntry(settings: QrSettings, logo: LogoAsset | null): HistoryEntry {
  const thumb = generateQr(settings, logo, { width: HISTORY.thumbnailSize });
  const keepCustom =
    logo &&
    logo.id === settings.logoId &&
    !logo.monogram &&
    !logo.monochrome &&
    logo.src.length <= HISTORY.maxCustomLogoLength;
  return {
    id: String(Date.now()),
    name: resolveFileName(settings),
    type: settings.content.type,
    summary: summarizeContent(settings.content),
    thumbnail: thumb.pngUrl ?? "",
    settings,
    customLogo: keepCustom && logo ? { name: logo.name, src: logo.src } : null,
    createdAt: new Date().toISOString(),
  };
}

interface ExportDeps {
  settings: QrSettings;
  logo: LogoAsset | null;
  result: QrResult;
  saveToHistory: (entry: HistoryEntry) => void;
  notify: (message: string) => void;
}

/** Descargar y copiar el QR actual; cada acción lo guarda en Recientes. */
export function useQrExport({ settings, logo, result, saveToHistory, notify }: ExportDeps) {
  const { canvas, svg } = result;
  const fileName = resolveFileName(settings);
  const ready = Boolean(canvas);

  const remember = useCallback(
    () => saveToHistory(createHistoryEntry(settings, logo)),
    [settings, logo, saveToHistory],
  );

  const downloadPng = useCallback(async () => {
    if (!canvas) return;
    const file = fileName + FILE_EXTENSIONS.png;
    downloadBlob(await canvasToBlob(canvas, MIME_TYPES.png), file);
    remember();
    notify(TOAST_TEXTS.downloaded(file));
  }, [canvas, fileName, remember, notify]);

  const downloadSvg = useCallback(() => {
    if (!svg) return;
    const file = fileName + FILE_EXTENSIONS.svg;
    downloadBlob(new Blob([svg], { type: MIME_TYPES.svg }), file);
    remember();
    notify(TOAST_TEXTS.downloaded(file));
  }, [svg, fileName, remember, notify]);

  const copyImage = useCallback(async () => {
    if (!canvas) return;
    try {
      await copyPngImage(canvasToBlob(canvas, MIME_TYPES.png));
      remember();
      notify(TOAST_TEXTS.copied);
    } catch {
      notify(TOAST_TEXTS.copyFailed);
    }
  }, [canvas, remember, notify]);

  const copySvg = useCallback(async () => {
    if (!svg) return;
    try {
      await copyText(svg);
      remember();
      notify(TOAST_TEXTS.copied);
    } catch {
      notify(TOAST_TEXTS.copyFailed);
    }
  }, [svg, remember, notify]);

  return { fileName, ready, downloadPng, downloadSvg, copyImage, copySvg };
}
