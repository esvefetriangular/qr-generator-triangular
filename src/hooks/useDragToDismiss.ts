"use client";

import { useEffect } from "react";
import { DOM_EVENTS as E, SHEET_DRAG as D } from "@/constants";

interface DragToDismissOptions {
  /** Contenido de la hoja (se mueve con el dedo). */
  sheet: HTMLElement | null;
  /** Fondo oscuro (se aclara mientras se arrastra). */
  overlay: HTMLElement | null;
  enabled: boolean;
  onDismiss: () => void;
}

function setTransition(element: HTMLElement | null, properties: string) {
  if (element) element.style.transition = properties;
}

/**
 * Cierra una hoja inferior al arrastrarla hacia abajo, como en iOS:
 * sigue al dedo, se cierra si pasa un umbral o se suelta rápido, y si no
 * vuelve a su sitio. Si el contenido tiene scroll, el arrastre solo empieza
 * cuando ese contenido está arriba del todo.
 */
export function useDragToDismiss({ sheet, overlay, enabled, onDismiss }: DragToDismissOptions) {
  useEffect(() => {
    if (!sheet || !enabled) return;

    const body = sheet.querySelector<HTMLElement>(D.bodySelector);
    const transform = `transform ${D.durationMs}ms ${D.easing}`;
    const fade = `opacity ${D.durationMs}ms ${D.easing}`;

    // Marca la hoja como desplazable para que el CSS permita el scroll táctil del contenido.
    const syncScrollable = () => {
      const scrollable = Boolean(body && body.scrollHeight > body.clientHeight);
      sheet.classList.toggle(D.scrollableClass, scrollable);
    };
    const resizeObserver = new ResizeObserver(syncScrollable);
    resizeObserver.observe(sheet);
    if (body) resizeObserver.observe(body);
    syncScrollable();

    let pointerId: number | null = null;
    let startY = 0;
    let startTime = 0;
    let offset = 0;
    let dragging = false;

    const apply = (y: number) => {
      offset = y;
      sheet.style.transform = y ? `translateY(${y}px)` : "";
      if (overlay) {
        const progress = Math.min(Math.max(y, 0) / sheet.offsetHeight, 1);
        overlay.style.opacity = String(Math.max(1 - progress, D.minOverlayOpacity));
      }
    };

    const reset = () => {
      pointerId = null;
      dragging = false;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0 || pointerId !== null) return;
      const target = event.target as HTMLElement;
      if (target.closest(D.ignoreSelector)) return;
      if (body?.contains(target) && body.scrollTop > 0) return;
      pointerId = event.pointerId;
      startY = event.clientY;
      startTime = event.timeStamp;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;
      const delta = event.clientY - startY;

      if (!dragging) {
        if (Math.abs(delta) < D.activation) return;
        // Hacia arriba dentro de un contenido con scroll: es scroll, no arrastre.
        if (delta < 0 && sheet.classList.contains(D.scrollableClass)) {
          reset();
          return;
        }
        dragging = true;
        sheet.setPointerCapture(event.pointerId);
        setTransition(sheet, "none");
        setTransition(overlay, "none");
      }

      event.preventDefault();
      apply(delta > 0 ? delta : delta * D.upwardResistance);
    };

    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;
      const wasDragging = dragging;
      reset();
      if (!wasDragging) return;

      // Un arrastre no debe disparar el clic del botón donde empezó.
      const swallowClick = (click: MouseEvent) => click.stopPropagation();
      sheet.addEventListener(E.click, swallowClick, { capture: true, once: true });
      window.setTimeout(
        () => sheet.removeEventListener(E.click, swallowClick, { capture: true }),
        D.clickGuardMs,
      );

      const velocity = offset / Math.max(event.timeStamp - startTime, 1);
      const shouldClose =
        offset > sheet.offsetHeight * D.closeRatio || velocity > D.closeVelocity;

      setTransition(sheet, transform);
      setTransition(overlay, fade);

      if (shouldClose) {
        apply(sheet.offsetHeight);
        window.setTimeout(onDismiss, D.durationMs);
      } else {
        apply(0);
        if (overlay) overlay.style.opacity = "";
      }
    };

    const onPointerCancel = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;
      reset();
      setTransition(sheet, transform);
      setTransition(overlay, fade);
      apply(0);
      if (overlay) overlay.style.opacity = "";
    };

    sheet.addEventListener(E.pointerDown, onPointerDown);
    sheet.addEventListener(E.pointerMove, onPointerMove);
    sheet.addEventListener(E.pointerUp, onPointerUp);
    sheet.addEventListener(E.pointerCancel, onPointerCancel);

    return () => {
      resizeObserver.disconnect();
      sheet.removeEventListener(E.pointerDown, onPointerDown);
      sheet.removeEventListener(E.pointerMove, onPointerMove);
      sheet.removeEventListener(E.pointerUp, onPointerUp);
      sheet.removeEventListener(E.pointerCancel, onPointerCancel);
    };
  }, [sheet, overlay, enabled, onDismiss]);
}
