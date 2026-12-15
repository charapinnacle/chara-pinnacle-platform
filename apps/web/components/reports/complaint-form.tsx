"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { CheckboxField } from "@/components/forms/checkbox-field";
import { controlClassName } from "@/components/forms/control-class";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { FormField, InputField, TextareaField } from "@/components/forms/form-field";
import { Notice } from "@/components/forms/notice";
import { SelectField } from "@/components/forms/select-field";
import { TextLink } from "@/components/forms/text-link";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { cardVariants } from "@/components/layout/card";
import { Input } from "@/components/ui/input";
import { submitComplaint } from "@/lib/actions/complaints";
import { formatFileSize } from "@/lib/documents/presentation";
import { characterCount } from "@/lib/i18n/format";
import { createLazyClient } from "@/lib/supabase/lazy-browser";
import { characters, cn } from "@/lib/utils";
import {
  COMPLAINT_BUCKET,
  COMPLAINT_DETAILS_MAX_CHARS,
  COMPLAINT_FILES_MAX,
  COMPLAINT_OUTCOME_MAX_CHARS,
  complaintCategoryOptions,
  complaintFormSchema,
  type ComplaintFormInput,
} from "@/lib/validation/complaint";
import { acceptedExtensions } from "@/lib/validation/documents";

const ids = {
  category: "complaint-category",
  details: "complaint-details",
  incidentOn: "complaint-date",
  reference: "complaint-reference",
  outcome: "complaint-outcome",
  files: "complaint-files",
  goodFaith: "complaint-good-faith",
} as const satisfies Record<keyof ComplaintFormInput, string>;

type Received = { reference: string; unsent: string[] };

type Outcome = { errors?: Record<string, string>; message?: string; received?: Received };

// The complaint is stored first, with a pending row per file; then the browser sends each file straight to Storage
// through the upload URL the Server Action signed for it. A file that fails to send leaves the complaint in place, and
// the confirmation names it.
export function ComplaintForm({ lang }: { lang: string }) {
  const form = useForm<ComplaintFormInput>({
    resolver: zodResolver(complaintFormSchema),
    defaultValues: { category: "", details: "", incidentOn: "", reference: "", outcome: "", files: [], goodFaith: false },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: "The complaint was not sent" });
  const details = characters(useWatch({ control, name: "details" }));
  const outcome = characters(useWatch({ control, name: "outcome" }));
  const [received, setReceived] = useState<Received | null>(null);
  const confirmation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (received) confirmation.current?.focus();
  }, [received]);

  function onSubmit(values: ComplaintFormInput) {
    return submit(
      async (): Promise<Outcome> => {
        // Loaded first: a client that fails to load must not report a stored complaint as not sent.
        const supabase = await createLazyClient();
        const result = await submitComplaint({
          ...values,
          files: values.files.map((file) => ({ name: file.name, size: file.size, type: file.type })),
        });
        if (!result.reference) return result;
        const uploads = result.uploads ?? [];
        const sent = await Promise.all(
          values.files.map(async (file, index) => {
            const upload = uploads[index];
            if (!upload) return false;
            const { error } = await supabase.storage
              .from(COMPLAINT_BUCKET)
              .uploadToSignedUrl(upload.path, upload.token, file, { contentType: file.type });
            return !error;
          }),
        );
        return { received: { reference: result.reference, unsent: values.files.filter((_, index) => !sent[index]).map((file) => file.name) } };
      },
      (result) => {
        if (result.received) setReceived(result.received);
      },
    );
  }

  if (received) {
    return (
      <div ref={confirmation} tabIndex={-1} role="status" className={cn(cardVariants({ padding: "lg", elevated: true }), "grid gap-3 outline-none")}>
        <h2 className="text-h2">Your complaint was received</h2>
        <p className="text-body">
          Your reference number is <strong className="font-mono">{received.reference}</strong>. We aim to give you a first answer within 15 business days.
        </p>
        {received.unsent.length > 0 ? (
          <Notice tone="warning" role="alert">
            {received.unsent.join(", ")} could not be sent. <TextLink href={`/${lang}/contact`}>Contact us</TextLink> with your reference
            number to send {received.unsent.length === 1 ? "it" : "them"} another way.
          </Notice>
        ) : null}
        <p className="text-body text-muted-foreground">
          You can follow it on <TextLink href={`/${lang}/reports`}>My reports</TextLink>, where you will see the outcome and our note.
        </p>
      </div>
    );
  }

  return (
    <form noValidate className="grid gap-6" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={ids} />
      <SelectField
        control={control}
        name="category"
        id={ids.category}
        label="What is your complaint about"
        placeholder="Choose a topic"
        options={complaintCategoryOptions}
      />
      <TextareaField
        control={control}
        name="details"
        id={ids.details}
        label="What happened"
        description={`20 to ${COMPLAINT_DETAILS_MAX_CHARS} characters. Do not include passwords. ${characterCount(details, COMPLAINT_DETAILS_MAX_CHARS)}.`}
      />
      <InputField control={control} name="incidentOn" id={ids.incidentOn} label="When it happened (optional)" type="date" />
      <InputField
        control={control}
        name="reference"
        id={ids.reference}
        label="Reference (optional)"
        autoComplete="off"
        description="For example an invoice number, the address of a vacancy or the name of a company."
      />
      <TextareaField
        control={control}
        name="outcome"
        id={ids.outcome}
        label="What would you like us to do"
        description={`For example a refund, a correction or a review of a decision. ${characterCount(outcome, COMPLAINT_OUTCOME_MAX_CHARS)}.`}
      />
      <FormField
        control={control}
        name="files"
        id={ids.files}
        label="Evidence (optional)"
        description={`Up to ${COMPLAINT_FILES_MAX} files: screenshots, messages or receipts. PDF, JPG or PNG, up to 15 MB each.`}
      >
        {(field) => (
          <div className="grid gap-2">
            <Input
              type="file"
              multiple
              id={field.id}
              name={field.name}
              ref={field.ref}
              accept={acceptedExtensions}
              aria-invalid={field["aria-invalid"]}
              aria-describedby={field["aria-describedby"]}
              className={cn("h-auto py-2.5", controlClassName)}
              onBlur={field.onBlur}
              onChange={(event) => field.onChange(Array.from(event.target.files ?? []))}
            />
            {field.value.length > 0 ? (
              <ul aria-label="Chosen files" className="grid gap-1 text-small text-muted-foreground">
                {field.value.map((file) => (
                  <li key={`${file.name}-${file.size}`} className="wrap-anywhere">
                    {file.name} ({formatFileSize(file.size)})
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        )}
      </FormField>
      <CheckboxField control={control} name="goodFaith" id={ids.goodFaith}>
        I confirm that this complaint is accurate to the best of my knowledge and that I am making it in good faith.
      </CheckboxField>
      <FormButton type="submit" busy={formState.isSubmitting}>
        {formState.isSubmitting ? "Sending..." : "Send complaint"}
      </FormButton>
    </form>
  );
}
