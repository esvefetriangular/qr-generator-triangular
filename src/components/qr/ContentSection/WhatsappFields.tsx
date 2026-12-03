import { CONTENT_TEXTS, INPUT_IDS } from "@/constants";
import { Field, FieldRow, TextInput } from "@/components/ui";
import { invalidProps } from "./invalidProps";
import type { ContentFieldsProps } from "./types";

export function WhatsappFields({ content, updateContent, errors, onFieldBlur }: ContentFieldsProps) {
  return (
    <FieldRow>
      <Field
        label={CONTENT_TEXTS.whatsappNumber}
        htmlFor={INPUT_IDS.whatsappNumber}
        error={errors.whatsappNumber?.message}
      >
        <TextInput
          id={INPUT_IDS.whatsappNumber}
          type="tel"
          mono
          {...invalidProps(INPUT_IDS.whatsappNumber, errors.whatsappNumber)}
          value={content.whatsappNumber}
          onBlur={onFieldBlur}
          onChange={(event) => updateContent("whatsappNumber", event.target.value)}
        />
      </Field>
      <Field
        label={CONTENT_TEXTS.whatsappMessage}
        htmlFor={INPUT_IDS.whatsappMessage}
        error={errors.whatsappMessage?.message}
      >
        <TextInput
          id={INPUT_IDS.whatsappMessage}
          {...invalidProps(INPUT_IDS.whatsappMessage, errors.whatsappMessage)}
          value={content.whatsappMessage}
          onBlur={onFieldBlur}
          onChange={(event) => updateContent("whatsappMessage", event.target.value)}
        />
      </Field>
    </FieldRow>
  );
}
