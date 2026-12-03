import { BUTTON_SIZES, BUTTON_VARIANTS, CONTENT_TEXTS, INPUT_IDS, ISSUE_CODES } from "@/constants";
import { Button, Field, TextArea } from "@/components/ui";
import { withDefaultProtocol } from "@/utils";
import { invalidProps } from "./invalidProps";
import type { ContentFieldsProps } from "./types";

/**
 * El enlace usa un textarea de una sola línea lógica que crece con el
 * contenido, para que las URLs largas se lean completas (sobre todo en móvil).
 */
export function LinkFields({ content, updateContent, errors, onFieldBlur }: ContentFieldsProps) {
  const issue = errors.url;
  const fix =
    issue?.code === ISSUE_CODES.missingProtocol ? (
      <Button
        size={BUTTON_SIZES.sm}
        variant={BUTTON_VARIANTS.soft}
        onClick={() => updateContent("url", withDefaultProtocol(content.url.trim()))}
      >
        {CONTENT_TEXTS.linkFix}
      </Button>
    ) : null;

  return (
    <Field
      label={CONTENT_TEXTS.linkLabel}
      htmlFor={INPUT_IDS.url}
      hint={CONTENT_TEXTS.linkHint}
      error={issue?.message}
      errorAction={fix}
    >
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
        {...invalidProps(INPUT_IDS.url, issue)}
        value={content.url}
        onBlur={onFieldBlur}
        onChange={(event) => updateContent("url", event.target.value)}
      />
    </Field>
  );
}
