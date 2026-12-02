"use client";

import { useEffect, useState } from "react";

/** `true` cuando las fuentes web cargaron, para dibujar textos en canvas con la familia correcta. */
export function useFontsReady(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    document.fonts.ready.then(() => {
      if (active) setReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  return ready;
}
