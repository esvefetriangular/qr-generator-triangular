import { CONTENT_TEXTS, INPUT_IDS } from "@/constants";
import { Field, FieldRow, TextInput } from "@/components/ui";
import type { ContentFieldsProps } from "./types";

export function WhatsappFields({ content, updateContent }: ContentFieldsProps) {
  return (
    <FieldRow>
      <Field label={CONTENT_TEXTS.whatsappNumber} htmlFor={INPUT_IDS.whatsappNumber}>
        <TextInput
          id={INPUT_IDS.whatsappNumber}
          type="tel"
          mono
          value={content.whatsappNumber}
          onChange={(event) => updateContent("whatsappNumber", event.target.value)}
        />
      </Field>
      <Field label={CONTENT_TEXTS.whatsappMessage} htmlFor={INPUT_IDS.whatsappMessage}>
        <TextInput
          id={INPUT_IDS.whatsappMessage}
          value={content.whatsappMessage}
          onChange={(event) => updateContent("whatsappMessage", event.target.value)}
        />
      </Field>
    </FieldRow>
  );
}
