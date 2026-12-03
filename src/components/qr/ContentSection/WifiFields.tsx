import { CONTENT_TEXTS, INPUT_IDS, WIFI_SECURITY, WIFI_SECURITY_OPTIONS } from "@/constants";
import { Field, FieldRow, Select, TextInput } from "@/components/ui";
import { invalidProps } from "./invalidProps";
import type { ContentFieldsProps } from "./types";

export function WifiFields({ content, updateContent, errors, onFieldBlur }: ContentFieldsProps) {
  const needsPassword = content.wifiSecurity !== WIFI_SECURITY.none;

  return (
    <FieldRow>
      <Field label={CONTENT_TEXTS.wifiSsid} htmlFor={INPUT_IDS.wifiSsid} error={errors.wifiSsid?.message}>
        <TextInput
          id={INPUT_IDS.wifiSsid}
          mono
          {...invalidProps(INPUT_IDS.wifiSsid, errors.wifiSsid)}
          value={content.wifiSsid}
          onBlur={onFieldBlur}
          onChange={(event) => updateContent("wifiSsid", event.target.value)}
        />
      </Field>
      {needsPassword && (
        <Field
          label={CONTENT_TEXTS.wifiPassword}
          htmlFor={INPUT_IDS.wifiPassword}
          error={errors.wifiPassword?.message}
        >
          <TextInput
            id={INPUT_IDS.wifiPassword}
            mono
            autoComplete="off"
            {...invalidProps(INPUT_IDS.wifiPassword, errors.wifiPassword)}
            value={content.wifiPassword}
            onBlur={onFieldBlur}
            onChange={(event) => updateContent("wifiPassword", event.target.value)}
          />
        </Field>
      )}
      <Field label={CONTENT_TEXTS.wifiSecurity} htmlFor={INPUT_IDS.wifiSecurity}>
        <Select
          id={INPUT_IDS.wifiSecurity}
          value={content.wifiSecurity}
          options={WIFI_SECURITY_OPTIONS}
          onValueChange={(value) => updateContent("wifiSecurity", value)}
        />
      </Field>
    </FieldRow>
  );
}
