"use client";

import { useCallback, useSyncExternalStore } from "react";
import { DOM_EVENTS, HISTORY, STORAGE_KEYS } from "@/constants";
import type { HistoryEntry } from "@/types/history";
import { readStorage, writeStorage } from "@/utils";

/* Almacén en memoria sincronizado con localStorage y entre pestañas. */
const EMPTY: HistoryEntry[] = [];
let cache: HistoryEntry[] | null = null;
const listeners = new Set<() => void>();

function getSnapshot(): HistoryEntry[] {
  if (cache === null) cache = readStorage<HistoryEntry[]>(STORAGE_KEYS.history, EMPTY);
  return cache;
}

function setEntries(next: HistoryEntry[]): void {
  let entries = next.slice(0, HISTORY.max);
  // Si la cuota se llena, se descartan los más antiguos hasta que quepa.
  while (!writeStorage(STORAGE_KEYS.history, entries) && entries.length > 1) {
    entries = entries.slice(0, -1);
  }
  cache = entries;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEYS.history) return;
    cache = null;
    listener();
  };
  window.addEventListener(DOM_EVENTS.storage, onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener(DOM_EVENTS.storage, onStorage);
  };
}

/** Códigos guardados en este navegador (máximo 30). */
export function useHistory() {
  const entries = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);

  /** Agrega al inicio, reemplazando uno igual (mismo nombre y contenido). */
  const add = useCallback((entry: HistoryEntry) => {
    const rest = getSnapshot().filter(
      (item) => !(item.name === entry.name && item.summary === entry.summary),
    );
    setEntries([entry, ...rest]);
  }, []);

  const remove = useCallback((id: string) => {
    setEntries(getSnapshot().filter((item) => item.id !== id));
  }, []);

  const clear = useCallback(() => setEntries([]), []);

  return { entries, add, remove, clear };
}
