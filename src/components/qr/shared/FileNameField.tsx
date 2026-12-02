import { EXPORT_TEXTS } from "@/constants";
import { Field, TextInput } from "@/components/ui";

interface FileNameFieldProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  /** Muestra las extensiones pegadas al campo. */
  suffix?: boolean;
}

export function FileNameField({ id, value, onChange, suffix = false }: FileNameFieldProps) {
  return (
    <Field label={EXPORT_TEXTS.fileName} htmlFor={id}>
      <TextInput
        id={id}
        mono
        value={value}
        suffix={suffix ? EXPORT_TEXTS.fileExtensions : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
    </Field>
  );
}
