import { HISTORY_TEXTS } from "@/constants";
import { Icon } from "@/components/ui";

interface HistorySearchProps {
  value: string;
  onChange: (value: string) => void;
}

/** `.search` */
export function HistorySearch({ value, onChange }: HistorySearchProps) {
  return (
    <div className="search">
      <Icon name="search" className="search__icon" />
      <input
        type="search"
        className="input search__input"
        aria-label={HISTORY_TEXTS.searchAria}
        placeholder={HISTORY_TEXTS.searchPlaceholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
