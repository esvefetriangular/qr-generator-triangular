import { Icon } from "../Icon/Icon";

interface CalloutProps {
  title: string;
  body: string;
}

/** `.callout` — explicación contextual con ícono de información. */
export function Callout({ title, body }: CalloutProps) {
  return (
    <div className="callout" aria-live="polite">
      <Icon name="info" className="callout__icon" />
      <div className="callout__text">
        <span className="callout__title">{title}</span>
        <span className="callout__body">{body}</span>
      </div>
    </div>
  );
}
