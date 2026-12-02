"use client";

import { useCallback, useState } from "react";
import { DEFAULT_SETTINGS } from "@/constants";
import type { QrContent, QrSettings } from "@/types/qr";

export type UpdateSetting = <K extends keyof QrSettings>(key: K, value: QrSettings[K]) => void;
export type UpdateContent = <K extends keyof QrContent>(key: K, value: QrContent[K]) => void;

/** Estado de todas las opciones del generador. */
export function useQrSettings() {
  const [settings, setSettings] = useState<QrSettings>(DEFAULT_SETTINGS);

  const updateSetting = useCallback<UpdateSetting>((key, value) => {
    setSettings((current) => ({ ...current, [key]: value }));
  }, []);

  const updateContent = useCallback<UpdateContent>((key, value) => {
    setSettings((current) => ({ ...current, content: { ...current.content, [key]: value } }));
  }, []);

  return { settings, updateSetting, updateContent, replaceSettings: setSettings };
}
