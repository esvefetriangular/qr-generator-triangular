"use client";

import { useCallback, useState } from "react";

export interface ToastState {
  id: number;
  message: string;
}

/** Mensaje temporal tras descargar o copiar. */
export function useToast() {
  const [toast, setToast] = useState<ToastState | null>(null);

  const show = useCallback((message: string) => {
    setToast({ id: Date.now(), message });
  }, []);

  const dismiss = useCallback(() => setToast(null), []);

  return { toast, show, dismiss };
}
