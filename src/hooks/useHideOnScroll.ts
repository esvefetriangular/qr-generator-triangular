"use client";

import { useEffect, useRef, useState } from "react";
import { DOM_EVENTS, SCROLL_HEADER } from "@/constants";

/**
 * `true` mientras el usuario baja por la página; vuelve a `false` en cuanto
 * sube o llega cerca del inicio. Sirve para ocultar y mostrar el header.
 */
export function useHideOnScroll(): boolean {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (y <= SCROLL_HEADER.revealZone) {
        setHidden(false);
      } else if (Math.abs(delta) >= SCROLL_HEADER.threshold) {
        // Mismo valor = React no vuelve a renderizar.
        setHidden(delta > 0);
      } else {
        return;
      }
      lastY.current = y;
    };

    window.addEventListener(DOM_EVENTS.scroll, onScroll, { passive: true });
    return () => window.removeEventListener(DOM_EVENTS.scroll, onScroll);
  }, []);

  return hidden;
}
