"use client";

import { useMemo } from "react";
import type { LogoAsset } from "@/types/logo";
import type { QrResult, QrSettings } from "@/types/qr";
import { generateQr } from "@/utils";
import { useIsClient } from "./useIsClient";

/** Genera PNG, SVG y estado a partir de las opciones actuales. */
export function useQrCode(
  settings: QrSettings,
  logo: LogoAsset | null,
  fontsReady: boolean,
): QrResult {
  const isClient = useIsClient();

  return useMemo(
    () => generateQr(settings, logo, { rasterize: isClient }),
    // `fontsReady` fuerza a redibujar el texto bajo el código con la fuente real.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [settings, logo, isClient, fontsReady],
  );
}
