"use client";

import { useState } from "react";
import { Collapsible } from "radix-ui";
import { CHECK_TONES, INPUT_IDS, PREVIEW_TEXTS, STATUS_TEXTS, STATUS_TONES, type IconName } from "@/constants";
import { Icon } from "@/components/ui";
import type { QrStatus } from "@/types/qr";
import { cn } from "@/utils";

const STATUS_ICONS = {
  [STATUS_TONES.ok]: "check",
  [STATUS_TONES.warn]: "warn",
  [STATUS_TONES.error]: "xCircle",
  [STATUS_TONES.idle]: "clock",
} as const satisfies Record<QrStatus["tone"], IconName>;

/** `.status.{ok|warn|error|idle}` — resumen del código con detalles plegables. */
export function QrStatusCard({ status }: { status: QrStatus }) {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible.Root className={cn("status", status.tone)} open={open} onOpenChange={setOpen}>
      <Collapsible.Trigger className="status__trigger" aria-controls={INPUT_IDS.checks}>
        <Icon name={STATUS_ICONS[status.tone]} strokeWidth={2.2} />
        <span className="status__title" role="status">
          {status.title}
        </span>
        <span className="status__toggle">
          {PREVIEW_TEXTS.details}
          <Icon name="chevronDown" size={16} className="chevron" />
        </span>
      </Collapsible.Trigger>
      <Collapsible.Content id={INPUT_IDS.checks} className="status__content">
        <ul className="status__checks">
          {status.checks.map((check) => (
            <li key={check.text} className={cn("status__check", check.tone !== CHECK_TONES.info && check.tone)}>
              {check.text}
            </li>
          ))}
          <li className="status__check note">
            <strong>{STATUS_TEXTS.beforePrintTitle}</strong>
            {STATUS_TEXTS.beforePrint}
          </li>
        </ul>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}
