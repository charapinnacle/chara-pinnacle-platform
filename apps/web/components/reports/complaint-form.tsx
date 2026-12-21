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
import { characterCount } from "@/lib/i18n/character-count";
import { complaintMessages } from "@/lib/i18n/messages/reports/complaint";
import { rich } from "@/lib/i18n/rich";
import { useLang } from "@/lib/i18n/use-lang";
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
export function ComplaintForm() {
  const lang = useLang();
  const t = complaintMessages(lang);
  const form = useForm<ComplaintFormInput>({
    resolver: zodResolver(complaintFormSchema(lang)),
    defaultValues: { category: "", details: "", incidentOn: "", reference: "", outcome: "", files: [], goodFaith: false },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.failure });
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
        <h2 className="text-h2">{t.receivedTitle}</h2>
        <p className="text-body">
          {rich(t.referenceIs(received.reference), {
            ref: (text) => (
              <strong dir="ltr" className="font-mono">
                {text}
              </strong>
            ),
          })}
        </p>
        {received.unsent.length > 0 ? (
          <Notice tone="warning" role="alert">
            {rich(t.unsent(received.unsent.join(", "), received.unsent.length), {
              link: (text) => <TextLink href={`/${lang}/contact`}>{text}</TextLink>,
            })}
          </Notice>
        ) : null}
        <p className="text-body text-muted-foreground">
          {rich(t.follow, { link: (text) => <TextLink href={`/${lang}/reports`}>{text}</TextLink> })}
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
        label={t.category}
        placeholder={t.chooseTopic}
        options={complaintCategoryOptions(lang)}
      />
      <TextareaField
        control={control}
        name="details"
        id={ids.details}
        label={t.details}
        description={t.detailsDescription(COMPLAINT_DETAILS_MAX_CHARS, characterCount(details, COMPLAINT_DETAILS_MAX_CHARS, lang))}
      />
      <InputField control={control} name="incidentOn" id={ids.incidentOn} label={t.incidentOn} type="date" />
      <InputField
        control={control}
        name="reference"
        id={ids.reference}
        label={t.reference}
        autoComplete="off"
        description={t.referenceDescription}
      />
      <TextareaField
        control={control}
        name="outcome"
        id={ids.outcome}
        label={t.outcome}
        description={t.outcomeDescription(characterCount(outcome, COMPLAINT_OUTCOME_MAX_CHARS, lang))}
      />
      <FormField
        control={control}
        name="files"
        id={ids.files}
        label={t.files}
        description={t.filesDescription(COMPLAINT_FILES_MAX)}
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
              <ul aria-label={t.chosenFiles} className="grid gap-1 text-small text-muted-foreground">
                {field.value.map((file) => (
                  <li key={`${file.name}-${file.size}`} className="wrap-anywhere">
                    {file.name} ({formatFileSize(file.size, lang)})
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        )}
      </FormField>
      <CheckboxField control={control} name="goodFaith" id={ids.goodFaith}>
        {t.goodFaith}
      </CheckboxField>
      <FormButton type="submit" busy={formState.isSubmitting}>
        {formState.isSubmitting ? t.sending : t.submit}
      </FormButton>
    </form>
  );
}
