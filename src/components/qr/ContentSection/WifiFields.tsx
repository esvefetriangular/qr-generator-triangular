import { CONTENT_TEXTS, INPUT_IDS, WIFI_SECURITY, WIFI_SECURITY_OPTIONS } from "@/constants";
import { Field, FieldRow, Select, TextInput } from "@/components/ui";
import type { ContentFieldsProps } from "./types";

export function WifiFields({ content, updateContent }: ContentFieldsProps) {
  const needsPassword = content.wifiSecurity !== WIFI_SECURITY.none;

  return (
    <FieldRow>
      <Field label={CONTENT_TEXTS.wifiSsid} htmlFor={INPUT_IDS.wifiSsid}>
        <TextInput
          id={INPUT_IDS.wifiSsid}
          mono
          value={content.wifiSsid}
          onChange={(event) => updateContent("wifiSsid", event.target.value)}
        />
      </Field>
      {needsPassword && (
        <Field label={CONTENT_TEXTS.wifiPassword} htmlFor={INPUT_IDS.wifiPassword}>
          <TextInput
            id={INPUT_IDS.wifiPassword}
            mono
            autoComplete="off"
            value={content.wifiPassword}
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
