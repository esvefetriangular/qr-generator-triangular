"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CONTENT_RULES } from "@/constants";
import type { ContentField } from "@/types/qr";

/**
 * Campo del paso 1 que se está escribiendo: sus errores esperan a que la
 * persona haga una pausa (o salga del campo) para no regañar a mitad de palabra.
 */
export function useTypingField() {
  const [field, setField] = useState<ContentField | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  const mark = useCallback((next: ContentField) => {
    clear();
    setField(next);
    timer.current = setTimeout(() => setField(null), CONTENT_RULES.typingDelayMs);
  }, []);

  const end = useCallback(() => {
    clear();
    setField(null);
  }, []);

  useEffect(() => clear, []);

  return { field, mark, end };
}
