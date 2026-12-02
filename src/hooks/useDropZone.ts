"use client";

import { useCallback, useState, type DragEvent } from "react";

/** Estado y manejadores para arrastrar y soltar un archivo. */
export function useDropZone(onFile: (file: File | undefined) => void) {
  const [isDragging, setIsDragging] = useState(false);

  const onDragOver = useCallback((event: DragEvent) => {
    event.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((event: DragEvent) => {
    event.preventDefault();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback(
    (event: DragEvent) => {
      event.preventDefault();
      setIsDragging(false);
      onFile(event.dataTransfer.files[0]);
    },
    [onFile],
  );

  return {
    isDragging,
    dropHandlers: { onDragEnter: onDragOver, onDragOver, onDragLeave, onDrop },
  };
}
