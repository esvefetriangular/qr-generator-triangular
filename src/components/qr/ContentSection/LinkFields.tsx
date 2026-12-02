import { CONTENT_TEXTS, INPUT_IDS } from "@/constants";
import { Field, TextArea } from "@/components/ui";
import type { ContentFieldsProps } from "./types";

/**
 * El enlace usa un textarea de una sola línea lógica que crece con el
 * contenido, para que las URLs largas se lean completas (sobre todo en móvil).
 */
export function LinkFields({ content, updateContent }: ContentFieldsProps) {
  return (
    <Field label={CONTENT_TEXTS.linkLabel} htmlFor={INPUT_IDS.url} hint={CONTENT_TEXTS.linkHint}>
      <TextArea
        id={INPUT_IDS.url}
        rows={1}
        inputMode="url"
        autoCapitalize="off"
        autoCorrect="off"
        autoComplete="url"
        spellCheck={false}
        mono
        autoGrow
        singleLine
        value={content.url}
        onChange={(event) => updateContent("url", event.target.value)}
      />
    </Field>
  );
}
