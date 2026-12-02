"use client";

import { useState } from "react";
import { BUTTON_COLORS, BUTTON_VARIANTS, HISTORY_TEXTS } from "@/constants";
import { Button } from "@/components/ui";

interface HistoryClearBarProps {
  count: number;
  onClear: () => void;
}

/** Borrar todo el historial con confirmación en línea. */
export function HistoryClearBar({ count, onClear }: HistoryClearBarProps) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <Button variant={BUTTON_VARIANTS.ghost} color={BUTTON_COLORS.danger} onClick={() => setConfirming(true)}>
        {HISTORY_TEXTS.clear}
      </Button>
    );
  }

  return (
    <div className="confirm-bar" role="alertdialog" aria-label={HISTORY_TEXTS.clearAria}>
      <span className="confirm-bar__text">{HISTORY_TEXTS.clearConfirm(count)}</span>
      <Button variant={BUTTON_VARIANTS.soft} onClick={() => setConfirming(false)} autoFocus>
        {HISTORY_TEXTS.cancel}
      </Button>
      <Button
        color={BUTTON_COLORS.danger}
        onClick={() => {
          onClear();
          setConfirming(false);
        }}
      >
        {HISTORY_TEXTS.clearAll}
      </Button>
    </div>
  );
}
