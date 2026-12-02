"use client";

import { useLayoutEffect } from "react";
import { SLIDING_INDICATOR as S } from "@/constants";

const PX = "px";

/**
 * Publica la posición y el tamaño del elemento activo de `container` como
 * variables CSS, para que un indicador absoluto se deslice hasta él y adopte
 * sus proporciones. Se recalcula al cambiar `activeKey` o el tamaño.
 */
export function useSlidingIndicator(
  container: HTMLElement | null,
  activeKey: string,
  activeSelector: string = S.activeSelector,
) {
  useLayoutEffect(() => {
    if (!container) return;

    const measure = () => {
      const active = container.querySelector<HTMLElement>(activeSelector);
      if (!active) return;
      const { style } = container;
      style.setProperty(S.vars.x, active.offsetLeft + PX);
      style.setProperty(S.vars.y, active.offsetTop + PX);
      style.setProperty(S.vars.width, active.offsetWidth + PX);
      style.setProperty(S.vars.height, active.offsetHeight + PX);
    };

    measure();
    // La primera posición se aplica sin animación; desde ahí, se desliza.
    const frame = requestAnimationFrame(() => container.classList.add(S.readyClass));

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    container.querySelectorAll<HTMLElement>(S.childrenSelector).forEach((child) => observer.observe(child));

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [container, activeKey, activeSelector]);
}
