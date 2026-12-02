import { COLOR_THEMES, STYLE_TEXTS } from "@/constants";
import { Field, SegmentedRadio } from "@/components/ui";
import type { BackgroundMode } from "@/types/qr";
import { ThemeChip } from "./ThemeChip";

interface BackgroundFieldProps {
  value: BackgroundMode;
  onChange: (value: BackgroundMode) => void;
}

/** Fondo blanco (código negro) o fondo oscuro (código blanco). */
export function BackgroundField({ value, onChange }: BackgroundFieldProps) {
  return (
    <Field label={STYLE_TEXTS.background}>
      <SegmentedRadio
        label={STYLE_TEXTS.backgroundAria}
        value={value}
        layout="cards"
        onValueChange={(next) => onChange(next as BackgroundMode)}
        items={COLOR_THEMES.map((theme) => ({
          value: theme.id,
          label: theme.label,
          hint: theme.hint,
          media: <ThemeChip background={theme.background} foreground={theme.foreground} />,
        }))}
      />
    </Field>
  );
}
