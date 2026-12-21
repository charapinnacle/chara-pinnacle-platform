"use client";

import type { Control, FieldPath, FieldValues } from "react-hook-form";
import { CheckboxField } from "@/components/forms/checkbox-field";
import { LegalLink } from "@/components/forms/text-link";
import { StatusBadge } from "@/components/feedback/status-badge";
import { formatDate } from "@/lib/i18n/format";
import { consentMessages } from "@/lib/i18n/messages/auth/consents";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { useLang } from "@/lib/i18n/use-lang";
import {
  AGE_ATTESTATION_SLUG,
  ageConfirmationLabel,
  consentLabel,
  displayTitle,
  isDraftDocument,
  type LegalDocumentSummary,
} from "@/lib/validation/consents";

type ConsentCheckboxProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  id: string;
  document: LegalDocumentSummary;
  attestationWording: string | null;
};

// One required consent of the sign-up form: the sentence with the title as a link to the document, and under it the
// version, the date and, for a placeholder text, a Draft badge. The age confirmation is one sentence.
export function ConsentCheckbox<T extends FieldValues>({
  control,
  name,
  id,
  document,
  attestationWording,
}: ConsentCheckboxProps<T>) {
  const lang = useLang();
  const t = consentMessages(lang);
  if (document.slug === AGE_ATTESTATION_SLUG) {
    return (
      <CheckboxField control={control} name={name} id={id} compact className="py-1.5">
        {ageConfirmationLabel(document, attestationWording, lang)}
      </CheckboxField>
    );
  }
  const label = consentLabel(document, lang);
  const title = displayTitle(document.title);
  const at = label.indexOf(title);
  return (
    <CheckboxField
      control={control}
      name={name}
      id={id}
      compact
      className="py-1.5"
      accessibleName={label}
      meta={
        <>
          <span>{t.version(String(document.version), formatDate(document.publishedAt, lang))}</span>
          {isDraftDocument(document) ? <StatusBadge className="px-1.5 py-0 text-caption">{t.draft}</StatusBadge> : null}
        </>
      }
    >
      <span>
        {label.slice(0, at)}
        <LegalLink lang={lang} slug={document.slug} newTabLabel={formsMessages(lang).opensInNewTab} tone="plain" className="relative z-10">
          {title}
        </LegalLink>
        {label.slice(at + title.length)}
      </span>
    </CheckboxField>
  );
}
