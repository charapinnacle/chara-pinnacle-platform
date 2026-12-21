"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { toast } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { TextareaField } from "@/components/forms/form-field";
import { TextLink } from "@/components/forms/text-link";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { sendInquiry } from "@/lib/actions/connection-actions";
import { characterCount } from "@/lib/i18n/character-count";
import { connectionFormsMessages } from "@/lib/i18n/messages/network/connections-forms";
import { useLang } from "@/lib/i18n/use-lang";
import { characters } from "@/lib/utils";
import { INQUIRY_MAX, inquiryFormSchema, type InquiryFormInput, type InquiryFormOutput } from "@/lib/validation/connection-actions";

const BODY_ID = "inquiry-body";

type SendInquiryProps = {
  // The employer, or since D91 the partner company, the inquiry is sent for.
  slug: string;
  senderName: string;
  partnerId: string;
  partnerName: string;
  // The button's words, in the page's language: "Send inquiry" for an employer, "Contact this company" for another partner.
  label?: string;
};

// "Send inquiry" on a partner's public profile (FR-P2 AC1, AC9; SOP step Send inquiry; D91 for another partner): a short
// inquiry that opens, or continues, the conversation of the sender with the partner, where the sender is then taken.
export function SendInquiry(props: SendInquiryProps) {
  const t = connectionFormsMessages(useLang()).inquiry;
  const [open, setOpen] = useState(false);
  return (
    <>
      <FormButton type="button" className="w-full sm:w-auto" onClick={() => setOpen(true)}>
        {props.label ?? t.button}
        <span className="sr-only normal-case">{t.to(props.partnerName)}</span>
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={t.title(props.partnerName)}>
        <InquiryForm {...props} onClose={() => setOpen(false)} />
      </ModalDialog>
    </>
  );
}

function InquiryForm({ slug, senderName, partnerId, partnerName, onClose }: SendInquiryProps & { onClose: () => void }) {
  const lang = useLang();
  const messages = connectionFormsMessages(lang);
  const t = messages.inquiry;
  const router = useRouter();
  const pathname = usePathname();
  const [existingHref, setExistingHref] = useState<string | null>(null);
  const form = useForm<InquiryFormInput, undefined, InquiryFormOutput>({
    resolver: zodResolver(inquiryFormSchema(lang)),
    defaultValues: { body: "" },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.failure });
  const length = characters(useWatch({ control, name: "body" }));

  function onSubmit(values: InquiryFormOutput) {
    return submit(
      () => sendInquiry(slug, partnerId, values, pathname),
      (result) => {
        setExistingHref(result.existingHref ?? null);
        if (!result.done) return;
        onClose();
        toast({ title: t.sentTitle, description: t.sentDescription(partnerName) });
        router.push(result.done.href);
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={{ body: BODY_ID }} />
      {existingHref ? (
        <p>
          <TextLink href={existingHref}>{t.openConversation(partnerName)}</TextLink>
        </p>
      ) : null}
      <p className="text-body leading-relaxed">{t.intro(partnerName, senderName)}</p>
      <TextareaField
        control={control}
        name="body"
        id={BODY_ID}
        label={t.yourInquiry}
        description={characterCount(length, INQUIRY_MAX, lang)}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          {messages.cancel}
        </FormButton>
        <FormButton type="submit" busy={formState.isSubmitting}>
          {t.submit}
        </FormButton>
      </div>
    </form>
  );
}
