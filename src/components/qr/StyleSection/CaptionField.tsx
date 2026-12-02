import { INPUT_IDS, STYLE_TEXTS } from "@/constants";
import { Switch, TextInput } from "@/components/ui";

interface CaptionFieldProps {
  show: boolean;
  text: string;
  onShowChange: (value: boolean) => void;
  onTextChange: (value: string) => void;
}

/** Interruptor + texto que se imprime bajo el código. */
export function CaptionField({ show, text, onShowChange, onTextChange }: CaptionFieldProps) {
  return (
    <div className="field wide">
      <Switch compact label={STYLE_TEXTS.caption} checked={show} onCheckedChange={onShowChange} />
      <TextInput
        id={INPUT_IDS.caption}
        aria-label={STYLE_TEXTS.caption}
        value={text}
        disabled={!show}
        onChange={(event) => onTextChange(event.target.value)}
      />
    </div>
  );
}
