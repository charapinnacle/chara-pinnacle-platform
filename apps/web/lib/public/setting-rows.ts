import type { Locale } from "@/lib/i18n/locale";
import { publicPartsMessages } from "@/lib/i18n/messages/public/public-parts";

type SettingLabel = keyof ReturnType<typeof publicPartsMessages>["settings"];
type SettingField = { key: string; label: SettingLabel };

export type SettingRow = { label: string; value: string; mailto: string | null };

// Only a plain address becomes a link: no query string, no display name, nothing a setting could add to the message.
const EMAIL_PATTERN = /^[A-Za-z0-9._+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;

export function settingRows(
  settings: Readonly<Record<string, string | undefined>>,
  fields: readonly SettingField[],
  lang: Locale,
): SettingRow[] {
  const labels = publicPartsMessages(lang).settings;
  return fields.flatMap(({ key, label }) => {
    const value = settings[key]?.trim();
    if (!value) return [];
    return [{ label: labels[label], value, mailto: EMAIL_PATTERN.test(value) ? `mailto:${value}` : null }];
  });
}

export const IMPRINT_FIELDS: readonly SettingField[] = [
  { key: "legal_entity_name", label: "legalEntity" },
  { key: "legal_entity_address", label: "address" },
  { key: "legal_entity_registration_number", label: "registrationNumber" },
  { key: "legal_entity_vat_id", label: "vatId" },
  { key: "legal_entity_email", label: "email" },
];

export const PRIVACY_FIELDS: readonly SettingField[] = [
  { key: "privacy_contact", label: "privacyContact" },
  { key: "data_protection_contact", label: "dataProtectionContact" },
];

export const CONTACT_FIELDS: readonly SettingField[] = [{ key: "legal_entity_email", label: "email" }, ...PRIVACY_FIELDS];

export const PRIVACY_POLICY_SLUG = "privacy-policy";
