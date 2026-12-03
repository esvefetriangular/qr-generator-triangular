/* eslint-disable @next/next/no-img-element -- SVG de marca servido desde /public */
import { BRAND_ASSETS, HEADER_TEXTS } from "@/constants";
import { Icon } from "@/components/ui";
import { cn } from "@/utils";

interface AppHeaderProps {
  historyCount: number;
  onOpenHistory: () => void;
  /** `.app-header.hidden` lo saca de la vista al bajar. */
  hidden?: boolean;
  /** `.app-header.raised` — sombra cuando hay contenido pasando por debajo. */
  raised?: boolean;
}

/** `.app-header` — sticky: se oculta al bajar y reaparece al subir. */
export function AppHeader({ historyCount, onOpenHistory, hidden = false, raised = false }: AppHeaderProps) {
  return (
    <header className={cn("app-header", hidden && "hidden", raised && "raised")}>
      <div className="app-header__stripe" aria-hidden="true" />
      <div className="app-header__inner">
        <div className="app-header__brand">
          <img className="app-header__logo" src={BRAND_ASSETS.logo} alt={BRAND_ASSETS.logoAlt} />
          <img className="app-header__symbol" src={BRAND_ASSETS.symbol} alt={BRAND_ASSETS.symbolAlt} />
          <span className="app-header__divider" aria-hidden="true" />
          <span className="app-header__title">{HEADER_TEXTS.title}</span>
        </div>
        <button
          type="button"
          className="history-button"
          onClick={onOpenHistory}
          aria-haspopup="dialog"
          aria-label={HEADER_TEXTS.historyAria(historyCount)}
        >
          <Icon name="history" />
          <span className="history-button__label">{HEADER_TEXTS.history}</span>
          {historyCount > 0 && <span className="history-button__badge">{historyCount}</span>}
        </button>
      </div>
    </header>
  );
}
