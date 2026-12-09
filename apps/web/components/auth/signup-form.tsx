"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { accountChoiceOptions, KIND_IS_FINAL } from "@/components/forms/account-kind-options";
import { StatusBadge } from "@/components/feedback/status-badge";
import { CheckboxField } from "@/components/forms/checkbox-field";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField } from "@/components/forms/form-field";
import { PasswordField } from "@/components/forms/password-field";
import { RadioGroupField } from "@/components/forms/radio-group-field";
import { LegalLink } from "@/components/forms/text-link";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { PartnerDraftNotice } from "@/components/consent/partner-draft-notice";
import { signUp } from "@/lib/actions/auth";
import { agreementParts, agreementText, displayTitle, isDraftDocument } from "@/lib/validation/consents";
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
  const choices = accountChoiceOptions(documents);
  const partners = choices.length > 2;
  const form = useForm<SignUpFormInput, undefined, SignUpFormOutput>({
    resolver: (values, context, options) =>
      zodResolver(signUpFormSchema((values.kind && documents[values.kind]) || [], partners))(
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
  const agreement = agreementParts(shown, attestationWording);
  // A partner choice says so in a notice above the box (PartnerDraftNotice).
  const drafts = (kind === "worker" || kind === "company") && shown.some(isDraftDocument);
  const { summaryRef, submit } = useServerFormSubmit(form, {
    failureTitle: "Could not create the account",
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
          You are creating {invitationAccounts[invitation.organizationType].label} to join {invitation.organizationName}. Use
          the address the invitation was sent to.
        </p>
      ) : (
        <RadioGroupField
          control={control}
          name="kind"
          id={ids.kind}
          legend={partners ? "Account type" : "I want to register as"}
          description={KIND_IS_FINAL}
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
        label="Email address"
        type="email"
        autoComplete="email"
        readOnly={invitation !== undefined}
      />
      <PasswordField
        control={control}
        name="password"
        id={ids.password}
        label="Password"
        autoComplete="new-password"
        checklist
      />
      {kind ? <PartnerDraftNotice choice={kind} documents={shown} /> : null}
      {shown.length > 0 ? (
        <CheckboxField
          control={control}
          name="agreed"
          id={ids.agreed}
          compact
          className="py-1.5"
          accessibleName={agreementText(agreement)}
          meta={
            drafts ? (
              <>
                <StatusBadge className="px-1.5 py-0 text-caption">Draft</StatusBadge>
                <span>Some of these documents are not yet approved by legal counsel.</span>
              </>
            ) : undefined
          }
        >
          <span>
            {agreement.map((part) =>
              typeof part === "string" ? (
                part
              ) : (
                <LegalLink key={part.slug} slug={part.slug} newTabLabel="(opens in a new tab)" tone="plain" className="relative z-10">
                  {displayTitle(part.title)}
                </LegalLink>
              ),
            )}
          </span>
        </CheckboxField>
      ) : null}
      <FormButton fullWidth type="submit" busy={formState.isSubmitting}>
        {formState.isSubmitting ? "Creating account..." : "Create account"}
      </FormButton>
    </form>
  );
}
