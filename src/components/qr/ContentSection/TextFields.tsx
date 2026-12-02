import { CONTENT_TEXTS, INPUT_IDS } from "@/constants";
import { Field, TextArea } from "@/components/ui";
import type { ContentFieldsProps } from "./types";

export function TextFields({ content, updateContent }: ContentFieldsProps) {
  return (
    <Field label={CONTENT_TEXTS.textLabel} htmlFor={INPUT_IDS.text}>
      <TextArea
        id={INPUT_IDS.text}
        rows={3}
        value={content.text}
        onChange={(event) => updateContent("text", event.target.value)}
      />
    </Field>
  );
}
