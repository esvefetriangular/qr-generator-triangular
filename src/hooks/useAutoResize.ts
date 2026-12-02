"use client";

import { useLayoutEffect, type RefObject } from "react";
import { TEXT_FIELD } from "@/constants";

/**
 * Ajusta la altura de un textarea a su contenido. Los límites (`min-height`
 * y `max-height`) los pone el CSS; por encima del máximo aparece el scroll.
 */
export function useAutoResize(ref: RefObject<HTMLTextAreaElement | null>, value: unknown, enabled = true) {
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || !enabled) return;

    const resize = () => {
      element.style.height = TEXT_FIELD.autoHeight;
      element.style.height = `${element.scrollHeight + element.offsetHeight - element.clientHeight}px`;
    };

    resize();
    // El ancho cambia al girar el teléfono o redimensionar: recalcula las líneas.
    // Solo reacciona a cambios de ancho, para no entrar en bucle con su propio alto.
    let lastWidth = element.clientWidth;
    const observer = new ResizeObserver(() => {
      if (element.clientWidth === lastWidth) return;
      lastWidth = element.clientWidth;
      resize();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, value, enabled]);
}
