"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { DOM_EVENTS, SCROLL_BEHAVIOR, SCROLL_HEADER, STEP_TRACKING as T } from "@/constants";

interface StepTrackerOptions {
  /** Ids de los destinos, en orden. El último se activa también al llegar al final. */
  targetIds: ReadonlyArray<string>;
  navId: string;
  /** Si el destino de un paso está oculto (p. ej. en móvil), se llama en lugar de hacer scroll. */
  onHiddenTarget?: (index: number) => void;
}

/**
 * Barra de pasos: sabe qué paso está a la vista (scroll spy), si la barra ya
 * quedó pegada arriba y lleva a cada paso con un clic.
 */
export function useStepTracker({ targetIds, navId, onHiddenTarget }: StepTrackerOptions) {
  const [active, setActive] = useState(0);
  const [stuck, setStuck] = useState(false);
  const lockUntil = useRef(0);
  /** Alto de la barra desplegada (con descripciones). */
  const expandedHeight = useRef(0);

  useEffect(() => {
    const track = () => {
      const nav = document.getElementById(navId);
      if (!nav) return;
      const navBox = nav.getBoundingClientRect();
      // Se mide dónde estaría la barra sin sticky (justo después de lo anterior),
      // no la barra misma: su caja cambia al pegarse y daría falsos cambios.
      const naturalTop = nav.previousElementSibling?.getBoundingClientRect().bottom ?? navBox.top;
      // El umbral es el alto del header aunque esté oculto (offsetHeight ignora el
      // transform): así ocultarlo o mostrarlo no vuelve a desplegar la barra.
      const headerHeight = document.querySelector<HTMLElement>(T.headerSelector)?.offsetHeight ?? 0;
      const isStuck = window.scrollY > 0 && naturalTop < headerHeight;
      if (!isStuck) expandedHeight.current = nav.offsetHeight;
      setStuck(isStuck);

      if (Date.now() < lockUntil.current) return;
      const line = navBox.bottom + T.activationOffset;
      let next = 0;
      targetIds.forEach((id, index) => {
        const target = document.getElementById(id);
        // Un destino oculto (offsetParent null) no cuenta.
        if (target?.offsetParent && target.getBoundingClientRect().top <= line) next = index;
      });
      const root = document.documentElement;
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= root.scrollHeight - T.bottomTolerance) {
        next = targetIds.length - 1;
      }
      setActive(next);
    };

    track();
    window.addEventListener(DOM_EVENTS.scroll, track, { passive: true });
    window.addEventListener(DOM_EVENTS.resize, track);
    return () => {
      window.removeEventListener(DOM_EVENTS.scroll, track);
      window.removeEventListener(DOM_EVENTS.resize, track);
    };
  }, [targetIds, navId]);

  // Al pegarse, la barra se encoge. Sin compensar, todo lo de abajo subiría de golpe,
  // el scroll cambiaría y la barra se despegaría y volvería a pegar (brincos).
  // Devolver la diferencia como margen deja el contenido exactamente donde estaba.
  useLayoutEffect(() => {
    const nav = document.getElementById(navId);
    if (!nav) return;
    if (!stuck) {
      nav.style.removeProperty(T.collapseVar);
      expandedHeight.current = nav.offsetHeight;
      return;
    }
    const collapse = Math.max(0, expandedHeight.current - nav.offsetHeight);
    nav.style.setProperty(T.collapseVar, `${collapse}px`);
  }, [stuck, navId]);

  const goTo = useCallback(
    (index: number) => {
      const target = document.getElementById(targetIds[index]);
      if (!target?.offsetParent) {
        onHiddenTarget?.(index);
        return;
      }
      lockUntil.current = Date.now() + T.lockMs;
      setActive(index);
      window.scrollTo({ top: scrollTargetFor(target, navId), behavior: SCROLL_BEHAVIOR });
      target.focus({ preventScroll: true });
      spotlight(target);
    },
    [targetIds, navId, onHiddenTarget],
  );

  return { active, stuck, goTo };
}

/**
 * Posición de scroll que deja la sección justo bajo la barra de pasos.
 * No basta `scroll-margin`: se calcula al empezar, y el header se oculta al
 * bajar y reaparece al subir durante el propio scroll. Aquí se descuenta el
 * header solo si va a quedar visible al llegar (subiendo o cerca del inicio).
 */
function scrollTargetFor(target: HTMLElement, navId: string): number {
  const nav = document.getElementById(navId);
  const stepsHeight = nav ? parseFloat(getComputedStyle(nav).getPropertyValue(T.stepsHeightVar)) || 0 : 0;
  const headerHeight = document.querySelector<HTMLElement>(T.headerSelector)?.offsetHeight ?? 0;
  const absoluteTop = target.getBoundingClientRect().top + window.scrollY;

  const withoutHeader = absoluteTop - stepsHeight - T.scrollGap;
  const headerShows = withoutHeader < window.scrollY || withoutHeader <= SCROLL_HEADER.revealZone;
  return Math.max(0, headerShows ? withoutHeader - headerHeight : withoutHeader);
}

const spotlightTimers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();

/** Resalta la sección elegida un momento (reinicia la animación si ya estaba). */
function spotlight(target: HTMLElement) {
  clearTimeout(spotlightTimers.get(target));
  target.classList.remove(T.spotlightClass);
  void target.offsetWidth; // fuerza el reinicio de la animación CSS
  target.classList.add(T.spotlightClass);
  spotlightTimers.set(
    target,
    setTimeout(() => target.classList.remove(T.spotlightClass), T.spotlightMs),
  );
}
