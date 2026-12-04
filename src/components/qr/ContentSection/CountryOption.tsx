import { CO, DO, GT, PA } from "country-flag-icons/react/3x2";
import { DIAL_PREFIX, PHONE_COUNTRIES } from "@/constants";
import type { PhoneCountry } from "@/types/qr";

const FLAGS = { CO, DO, PA, GT } satisfies Record<PhoneCountry, unknown>;

interface CountryOptionProps {
  country: PhoneCountry;
  name: string;
  /** En el botón solo van bandera e indicativo; en la lista, también el nombre. */
  compact?: boolean;
}

/** `.country` — bandera + nombre + indicativo. */
export function CountryOption({ country, name, compact = false }: CountryOptionProps) {
  const Flag = FLAGS[country];
  return (
    <span className="country">
      <Flag className="country__flag" aria-hidden="true" />
      {!compact && <span className="country__name">{name}</span>}
      <span className="country__dial">
        {DIAL_PREFIX}
        {PHONE_COUNTRIES[country].dialCode}
      </span>
    </span>
  );
}
