"use client";

import { useState } from "react";
import { Collapsible } from "radix-ui";
import { EXPORT_TEXTS, INPUT_IDS } from "@/constants";
import { Icon } from "@/components/ui";
import { ResolutionPicker } from "../shared/ResolutionPicker";

interface DownloadOptionsProps {
  resolution: number;
  onResolutionChange: (value: number) => void;
}

/** `.disclosure` — resolución de la descarga, plegada por defecto. */
export function DownloadOptions({ resolution, onResolutionChange }: DownloadOptionsProps) {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible.Root className="disclosure" open={open} onOpenChange={setOpen}>
      <Collapsible.Trigger className="disclosure__trigger" aria-controls={INPUT_IDS.downloadOptions}>
        {EXPORT_TEXTS.options}
        <span className="disclosure__summary">{EXPORT_TEXTS.pixels(resolution)}</span>
        <Icon name="chevronDown" size={16} className="chevron" />
      </Collapsible.Trigger>
      <Collapsible.Content id={INPUT_IDS.downloadOptions} className="disclosure__content">
        <ResolutionPicker value={resolution} onChange={onResolutionChange} />
      </Collapsible.Content>
    </Collapsible.Root>
  );
}
