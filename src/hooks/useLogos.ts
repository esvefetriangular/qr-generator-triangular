"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CUSTOM_LOGO_ID, LOGO_PRESETS, LOGO_TEXTS } from "@/constants";
import type { LogoAsset } from "@/types/logo";
import { blobToDataUrl, isImageFile, loadLogoFromSource, loadPresetLogo } from "@/utils";

/**
 * Logos disponibles: los de la marca (cargados cuando hay fuentes, por los
 * monogramas) y el que suba el usuario.
 */
export function useLogos(fontsReady: boolean) {
  const [presets, setPresets] = useState<LogoAsset[]>([]);
  const [custom, setCustom] = useState<LogoAsset | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!fontsReady) return;
    let active = true;
    Promise.all(LOGO_PRESETS.map(loadPresetLogo)).then((assets) => {
      if (active) setPresets(assets);
    });
    return () => {
      active = false;
    };
  }, [fontsReady]);

  const setCustomFromSource = useCallback(async (name: string, src: string) => {
    try {
      setCustom(await loadLogoFromSource(CUSTOM_LOGO_ID, name, src));
      setError(null);
      return true;
    } catch {
      setError(LOGO_TEXTS.readError);
      return false;
    }
  }, []);

  /** Lee un archivo del usuario. Devuelve `true` si quedó cargado. */
  const loadFile = useCallback(
    async (file: File | null | undefined) => {
      if (!isImageFile(file)) return false;
      try {
        return await setCustomFromSource(file.name, await blobToDataUrl(file));
      } catch {
        setError(LOGO_TEXTS.readError);
        return false;
      }
    },
    [setCustomFromSource],
  );

  const logos = useMemo(() => (custom ? [...presets, custom] : presets), [presets, custom]);
  const getLogo = useCallback(
    (id: string) => logos.find((logo) => logo.id === id) ?? null,
    [logos],
  );

  return { logos, custom, error, loadFile, setCustomFromSource, getLogo };
}
