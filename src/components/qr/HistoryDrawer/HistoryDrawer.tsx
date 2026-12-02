"use client";

import { useState } from "react";
import { HISTORY, HISTORY_TEXTS, SIDES } from "@/constants";
import { Sheet } from "@/components/ui";
import type { HistoryEntry } from "@/types/history";
import { HistoryClearBar } from "./HistoryClearBar";
import { HistoryEmpty } from "./HistoryEmpty";
import { HistoryItem } from "./HistoryItem";
import { HistorySearch } from "./HistorySearch";

interface HistoryDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  entries: HistoryEntry[];
  onOpenEntry: (entry: HistoryEntry) => void;
  onDownloadEntry: (entry: HistoryEntry) => void;
  onRemoveEntry: (id: string) => void;
  onClear: () => void;
}

function matches(entry: HistoryEntry, query: string): boolean {
  return `${entry.name} ${entry.summary}`.toLowerCase().includes(query);
}

/** Panel lateral "Recientes": buscar, reabrir, descargar o quitar códigos guardados. */
export function HistoryDrawer({
  open,
  onOpenChange,
  entries,
  onOpenEntry,
  onDownloadEntry,
  onRemoveEntry,
  onClear,
}: HistoryDrawerProps) {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const visible = normalized ? entries.filter((entry) => matches(entry, normalized)) : entries;
  const hasEntries = entries.length > 0;

  const handleOpenChange = (next: boolean) => {
    if (!next) setQuery("");
    onOpenChange(next);
  };

  return (
    <Sheet
      open={open}
      onOpenChange={handleOpenChange}
      side={SIDES.right}
      title={HISTORY_TEXTS.title}
      description={HISTORY_TEXTS.subtitle(HISTORY.max)}
      closeLabel={HISTORY_TEXTS.close}
      footer={hasEntries ? <HistoryClearBar count={entries.length} onClear={onClear} /> : undefined}
    >
      {hasEntries && <HistorySearch value={query} onChange={setQuery} />}
      {visible.length > 0 && (
        <ul className="history-list">
          {visible.map((entry) => (
            <HistoryItem
              key={entry.id}
              entry={entry}
              onOpen={() => {
                onOpenEntry(entry);
                handleOpenChange(false);
              }}
              onDownload={() => onDownloadEntry(entry)}
              onRemove={() => onRemoveEntry(entry.id)}
            />
          ))}
        </ul>
      )}
      {hasEntries && visible.length === 0 && (
        <p className="history-list__empty">{HISTORY_TEXTS.noMatches(query.trim())}</p>
      )}
      {!hasEntries && <HistoryEmpty onCreate={() => handleOpenChange(false)} />}
    </Sheet>
  );
}
