"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { accountChoiceOptions } from "@/components/forms/account-kind-options";
import { defaultLocale } from "@/lib/i18n/locale";
import { accountMessages } from "@/lib/i18n/messages/auth/account";
import { consentMessages } from "@/lib/i18n/messages/auth/consents";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { useLang } from "@/lib/i18n/use-lang";
import { CheckboxField } from "@/components/forms/checkbox-field";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField } from "@/components/forms/form-field";
import { PasswordField } from "@/components/forms/password-field";
import { RadioGroupField } from "@/components/forms/radio-group-field";
import { LegalLink } from "@/components/forms/text-link";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { signUp } from "@/lib/actions/auth";
import { agreementParts, agreementText, displayTitle } from "@/lib/validation/consents";
import { invitationAccounts, type OrganizationType } from "@/lib/validation/team";
import {
  signUpFormSchema,
  type AccountChoice,
  type SignUpDocuments,
  type SignUpFormInput,
  type SignUpFormOutput,
} from "@/lib/validation/sign-up";

type SignUpFormProps = {
  documents: SignUpDocuments;
  attestationWording: string | null;
  invitation?: { token: string; email: string; organizationName: string; organizationType: OrganizationType };
  preselectedKind?: AccountChoice;
  defaultEmail?: string;
};

const ids = {
  kind: "signup-kind",
  email: "signup-email",
  password: "signup-password",
  agreed: "signup-agreed",
};

export function SignupForm({ documents, attestationWording, invitation, preselectedKind, defaultEmail = "" }: SignUpFormProps) {
  const lang = useLang();
  const t = accountMessages(lang).signUp;
  const choices = accountChoiceOptions(documents, lang);
  const partners = choices.length > 2;
  const form = useForm<SignUpFormInput, undefined, SignUpFormOutput>({
    resolver: (values, context, options) =>
      zodResolver(signUpFormSchema((values.kind && documents[values.kind]) || [], partners, lang))(
        values,
        context,
        options,
      ),
    defaultValues: invitation
      ? {
          kind: invitationAccounts[invitation.organizationType].choice,
          email: invitation.email,
          password: "",
          agreed: false,
        }
      : preselectedKind
        ? { kind: preselectedKind, email: defaultEmail, password: "", agreed: false }
        : { email: defaultEmail, password: "", agreed: false },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit, setValue } = form;
  const kind = useWatch({ control, name: "kind" });
  const shown = (kind && documents[kind]) || [];
  const agreement = agreementParts(shown, attestationWording, lang);
  const { summaryRef, submit } = useServerFormSubmit(form, {
    failureTitle: t.failure,
    clearOnFailure: "password",
  });

  const summaryIds = {
    kind: ids.kind,
    email: ids.email,
    password: ids.password,
    agreed: ids.agreed,
  };

  function onSubmit(values: SignUpFormOutput) {
    return submit(() =>
      signUp(
        {
          kind: values.kind,
          email: values.email,
          password: values.password,
          consents: values.agreed ? shown.map((document) => ({ purpose: document.slug, version: document.version })) : [],
        },
        invitation?.token,
      ),
    );
  }

  return (
    <form
      method="post"
      noValidate
      className="grid gap-6"
      onSubmit={(event) => handleSubmit(onSubmit)(event)}
    >
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={summaryIds} />
      {invitation ? (
        <p className="text-body leading-relaxed">
          {t.invitation(t.invitationAccount[invitation.organizationType], invitation.organizationName)}
        </p>
      ) : (
        <RadioGroupField
          control={control}
          name="kind"
          id={ids.kind}
          legend={partners ? t.accountType : t.registerAs}
          description={formsMessages(lang).kindIsFinal}
          options={choices}
          onValueChange={() => {
            setValue("agreed", false);
            form.clearErrors("agreed");
          }}
        />
      )}
      <InputField
        control={control}
        name="email"
        id={ids.email}
        label={t.email}
        type="email"
        autoComplete="email"
        readOnly={invitation !== undefined}
      />
      <PasswordField
        control={control}
        name="password"
        id={ids.password}
        label={t.password}
        autoComplete="new-password"
        checklist
      />
      {shown.length > 0 ? (
        <CheckboxField
          control={control}
          name="agreed"
          id={ids.agreed}
          compact
          className="py-1.5"
          accessibleName={agreementText(agreement)}
        >
          <span>
            {agreement.map((part) =>
              typeof part === "string" ? (
                part
              ) : (
                <LegalLink key={part.slug} lang={lang} slug={part.slug} newTabLabel={formsMessages(lang).opensInNewTab} tone="plain" className="relative z-10">
                  {displayTitle(part.title)}
                </LegalLink>
              ),
            )}
          </span>
        </CheckboxField>
      ) : null}
      {shown.length > 0 && lang !== defaultLocale ? (
        <p className="-mt-3 text-small text-muted-foreground">{consentMessages(lang).englishOnly}</p>
      ) : null}
      <FormButton fullWidth type="submit" busy={formState.isSubmitting}>
        {formState.isSubmitting ? t.submitting : t.submit}
      </FormButton>
    </form>
  );
}
