"use client";

import { useForm, useWatch } from "react-hook-form";
import { accountChoiceOptions } from "@/components/forms/account-kind-options";
import { consentMessages } from "@/lib/i18n/messages/auth/consents";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { useLang } from "@/lib/i18n/use-lang";
import { RadioGroupField } from "@/components/forms/radio-group-field";
import { ConsentForm } from "@/components/consent/consent-form";
import { PartnerDraftNotice } from "@/components/consent/partner-draft-notice";
import { chooseAccountKind } from "@/lib/actions/consents";
import type { AccountChoice, SignUpDocuments } from "@/lib/validation/sign-up";
import { BRAND_NAME } from "@/lib/brand";

type ChooseKindFormProps = {
  documents: SignUpDocuments;
  attestationWording: string | null;
};

// The kind is only picked here; the consent form below is the form that submits, once its documents are accepted.
export function ChooseKindForm({ documents, attestationWording }: ChooseKindFormProps) {
  const lang = useLang();
  const { control } = useForm<{ kind?: AccountChoice }>({ defaultValues: {} });
  const kind = useWatch({ control, name: "kind" });
  const shown = (kind && documents[kind]) || [];
  return (
    <div className="grid gap-6">
      <RadioGroupField
        control={control}
        name="kind"
        id="onboarding-kind"
        legend={consentMessages(lang).useAs(BRAND_NAME)}
        description={formsMessages(lang).kindIsFinal}
        options={accountChoiceOptions(documents, lang)}
      />
      {kind ? (
        <>
          <PartnerDraftNotice choice={kind} documents={shown} />
          <ConsentForm
            key={kind}
            documents={shown}
            attestationWording={attestationWording}
            submitLabel={consentMessages(lang).createMyAccount}
            onAccept={(entries) => chooseAccountKind(kind, entries)}
          />
        </>
      ) : null}
    </div>
  );
}
