import { BUTTON_COLORS, HISTORY_TEXTS } from "@/constants";
import { Button, Icon } from "@/components/ui";

/** `.empty-state` */
export function HistoryEmpty({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon">
        <Icon name="history" size={26} />
      </span>
      <h3 className="empty-state__title">{HISTORY_TEXTS.emptyTitle}</h3>
      <p className="empty-state__body">{HISTORY_TEXTS.emptyBody}</p>
      <Button color={BUTTON_COLORS.primary} onClick={onCreate}>
        {HISTORY_TEXTS.emptyAction}
      </Button>
    </div>
  );
}
