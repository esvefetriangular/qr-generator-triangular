import { CONTENT_TEXTS, INPUT_IDS } from "@/constants";
import { Field, TextArea } from "@/components/ui";
import { invalidProps } from "./invalidProps";
import type { ContentFieldsProps } from "./types";

export function TextFields({ content, updateContent, errors, onFieldBlur }: ContentFieldsProps) {
  return (
    <Field label={CONTENT_TEXTS.textLabel} htmlFor={INPUT_IDS.text} error={errors.text?.message}>
      <TextArea
        id={INPUT_IDS.text}
        rows={3}
        {...invalidProps(INPUT_IDS.text, errors.text)}
        value={content.text}
        onBlur={onFieldBlur}
        onChange={(event) => updateContent("text", event.target.value)}
      />
    </Field>
  );
}
