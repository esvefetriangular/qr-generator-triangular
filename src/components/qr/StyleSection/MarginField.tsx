import { INPUT_IDS, MARGIN_OPTIONS, STYLE_TEXTS } from "@/constants";
import { Field, Select } from "@/components/ui";

interface MarginFieldProps {
  value: number;
  onChange: (value: number) => void;
}

export function MarginField({ value, onChange }: MarginFieldProps) {
  return (
    <Field label={STYLE_TEXTS.margin} htmlFor={INPUT_IDS.margin} className="tall-label">
      <Select
        id={INPUT_IDS.margin}
        value={String(value)}
        options={MARGIN_OPTIONS}
        onValueChange={(next) => onChange(Number(next))}
      />
    </Field>
  );
}
