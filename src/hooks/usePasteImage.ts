"use client";

import { useEffect } from "react";
import { DOM_EVENTS } from "@/constants";
import { findImageInClipboard } from "@/utils";

/** Llama a `onImage` cuando el usuario pega una imagen en cualquier parte de la página. */
export function usePasteImage(onImage: (file: File) => void) {
  useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      const file = findImageInClipboard(event.clipboardData);
      if (file) onImage(file);
    };
    document.addEventListener(DOM_EVENTS.paste, handlePaste);
    return () => document.removeEventListener(DOM_EVENTS.paste, handlePaste);
  }, [onImage]);
}
