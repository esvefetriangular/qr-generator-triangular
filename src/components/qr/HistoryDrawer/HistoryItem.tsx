/* eslint-disable @next/next/no-img-element -- miniaturas en data URL */
import { BUTTON_SIZES, BUTTON_VARIANTS, CONTENT_TYPE_OPTIONS, CUSTOM_LOGO_ID, FILE_EXTENSIONS, HISTORY_TEXTS, LOGO_PRESETS, LOGO_TEXTS } from "@/constants";
import { Button, Icon, Menu } from "@/components/ui";
import type { HistoryEntry } from "@/types/history";
import { formatWhen } from "@/utils";

interface HistoryItemProps {
  entry: HistoryEntry;
  onOpen: () => void;
  onDownload: () => void;
  onRemove: () => void;
}

function logoName(entry: HistoryEntry): string {
  if (entry.settings.logoId === CUSTOM_LOGO_ID) {
    return entry.customLogo?.name ?? LOGO_TEXTS.customFallbackName;
  }
  return LOGO_PRESETS.find((preset) => preset.id === entry.settings.logoId)?.name ?? "";
}

/** `.history-item` — miniatura, datos y acciones de un código guardado. */
export function HistoryItem({ entry, onOpen, onDownload, onRemove }: HistoryItemProps) {
  const type = CONTENT_TYPE_OPTIONS.find((option) => option.value === entry.type) ?? CONTENT_TYPE_OPTIONS[0];
  const file = entry.name + FILE_EXTENSIONS.png;

  return (
    <li className="history-item">
      <button
        type="button"
        className="history-item__main"
        onClick={onOpen}
        aria-label={HISTORY_TEXTS.openAria(entry.name)}
      >
        <span className="history-item__thumb">
          {entry.thumbnail && <img src={entry.thumbnail} alt="" />}
        </span>
        <span className="history-item__text">
          <span className="history-item__name">{entry.name}</span>
          <span className="history-item__summary">
            <Icon name={type.icon} size={14} />
            <span className="history-item__ellipsis">{entry.summary}</span>
          </span>
          <span className="history-item__meta">
            {HISTORY_TEXTS.meta(logoName(entry), formatWhen(entry.createdAt))}
          </span>
        </span>
      </button>

      <div className="history-item__actions">
        <Button size={BUTTON_SIZES.sm} variant={BUTTON_VARIANTS.outline} onClick={onOpen} aria-label={HISTORY_TEXTS.openAria(entry.name)}>
          {HISTORY_TEXTS.open}
        </Button>
        <Button variant={BUTTON_VARIANTS.soft} iconOnly icon="download" onClick={onDownload} aria-label={HISTORY_TEXTS.downloadAria(file)} />
        <Button variant={BUTTON_VARIANTS.ghost} iconOnly icon="trash" onClick={onRemove} aria-label={HISTORY_TEXTS.removeAria(entry.name)} />
      </div>

      <div className="history-item__more">
        <Menu
          label={HISTORY_TEXTS.moreAria(entry.name)}
          trigger={
            <Button variant={BUTTON_VARIANTS.soft} iconOnly icon="more" aria-label={HISTORY_TEXTS.moreAria(entry.name)} />
          }
          items={[
            { label: HISTORY_TEXTS.menuDownload, icon: "download", onSelect: onDownload },
            { label: HISTORY_TEXTS.menuRemove, icon: "trash", onSelect: onRemove, danger: true },
          ]}
        />
      </div>
    </li>
  );
}
