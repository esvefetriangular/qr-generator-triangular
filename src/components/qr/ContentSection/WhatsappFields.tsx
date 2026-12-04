"use client";

import { useMask } from "@react-input/mask";
import { CONTENT_TEXTS, INPUT_IDS, PHONE_COUNTRY_OPTIONS } from "@/constants";
import { Field, FieldRow, Select, TextInput } from "@/components/ui";
import type { PhoneCountry } from "@/types/qr";
import { formatPhone, phoneMaskOptions } from "@/utils";
import { CountryOption } from "./CountryOption";
import { invalidProps } from "./invalidProps";
import type { ContentFieldsProps } from "./types";

export function WhatsappFields({ content, updateContent, errors, onFieldBlur }: ContentFieldsProps) {
  const numberRef = useMask(phoneMaskOptions(content.whatsappCountry));

  // Al cambiar de país, el número toma su formato (y se recorta si sobran dígitos).
  const changeCountry = (country: PhoneCountry) => {
    updateContent("whatsappCountry", country);
    updateContent("whatsappNumber", formatPhone(content.whatsappNumber, country));
  };

  return (
    <FieldRow>
      <div className="phone-field">
        <Field label={CONTENT_TEXTS.whatsappCountry} htmlFor={INPUT_IDS.whatsappCountry}>
          <Select
            id={INPUT_IDS.whatsappCountry}
            value={content.whatsappCountry}
            options={PHONE_COUNTRY_OPTIONS}
            onValueChange={changeCountry}
            renderOption={(option) => <CountryOption country={option.value} name={option.label} />}
            renderValue={(option) => <CountryOption country={option.value} name={option.label} compact />}
          />
        </Field>
        <Field
          label={CONTENT_TEXTS.whatsappNumber}
          htmlFor={INPUT_IDS.whatsappNumber}
          error={errors.whatsappNumber?.message}
        >
          <TextInput
            ref={numberRef}
            id={INPUT_IDS.whatsappNumber}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            mono
            {...invalidProps(INPUT_IDS.whatsappNumber, errors.whatsappNumber)}
            value={content.whatsappNumber}
            onBlur={onFieldBlur}
            onChange={(event) => updateContent("whatsappNumber", event.target.value)}
          />
        </Field>
      </div>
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
