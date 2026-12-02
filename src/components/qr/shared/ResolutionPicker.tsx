import { EXPORT_TEXTS, RESOLUTION_OPTIONS } from "@/constants";
import { Field, SegmentedRadio } from "@/components/ui";

interface ResolutionPickerProps {
  value: number;
  onChange: (value: number) => void;
}

export function ResolutionPicker({ value, onChange }: ResolutionPickerProps) {
  return (
    <Field label={EXPORT_TEXTS.resolution}>
      <SegmentedRadio
        label={EXPORT_TEXTS.resolution}
        value={String(value)}
        items={RESOLUTION_OPTIONS}
        onValueChange={(next) => onChange(Number(next))}
      />
    </Field>
  );
}
