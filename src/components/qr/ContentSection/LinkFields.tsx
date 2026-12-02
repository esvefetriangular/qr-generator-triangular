import { CONTENT_TEXTS, INPUT_IDS } from "@/constants";
import { Field, TextInput } from "@/components/ui";
import type { ContentFieldsProps } from "./types";

export function LinkFields({ content, updateContent }: ContentFieldsProps) {
  return (
    <Field label={CONTENT_TEXTS.linkLabel} htmlFor={INPUT_IDS.url} hint={CONTENT_TEXTS.linkHint}>
      <TextInput
        id={INPUT_IDS.url}
        type="url"
        inputMode="url"
        mono
        value={content.url}
        onChange={(event) => updateContent("url", event.target.value)}
      />
    </Field>
  );
}
