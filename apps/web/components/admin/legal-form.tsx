"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { CheckboxField } from "@/components/forms/checkbox-field";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { publishLegalDocument } from "@/lib/actions/admin-staff";
import { legalAdminMessages } from "@/lib/i18n/messages/admin/legal";
import { useLang } from "@/lib/i18n/use-lang";
import { adminPath } from "@/lib/routes";
import { legalDocumentSchema, type LegalDocumentForm } from "@/lib/validation/admin";

const ids = { slug: "legal-slug", title: "legal-title", body: "legal-body", changeSummary: "legal-summary", isDraft: "legal-draft" } as const;

export function LegalForm({ slug, title }: { slug: string; title: string }) {
  const router = useRouter();
  const lang = useLang();
  const t = legalAdminMessages(lang).form;
  const form = useForm<LegalDocumentForm>({
    resolver: zodResolver(legalDocumentSchema(lang)),
    defaultValues: { slug, title, body: "", changeSummary: "", isDraft: false },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit, reset } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.failure });

  function onSubmit(values: LegalDocumentForm) {
    return submit(
      () => publishLegalDocument(values),
      (result) => {
        if (!result.done || result.version === undefined) return;
        reset({ slug: "", title: "", body: "", changeSummary: "", isDraft: false });
        toast({ title: t.publishedVersion(result.version), description: t.document(values.slug) });
        router.replace(adminPath(lang, "legal"));
        router.refresh();
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={ids} />
      <InputField
        control={control}
        name="slug"
        id={ids.slug}
        label={t.slug}
        description={t.slugHint}
        autoComplete="off"
        maxLength={60}
      />
      <InputField control={control} name="title" id={ids.title} label={t.title} autoComplete="off" maxLength={200} />
      <TextareaField control={control} name="body" id={ids.body} label={t.body} />
      <TextareaField
        control={control}
        name="changeSummary"
        id={ids.changeSummary}
        label={t.changeSummary}
        description={t.changeSummaryHint}
      />
      <CheckboxField control={control} name="isDraft" id={ids.isDraft}>
        {t.isDraft}
      </CheckboxField>
      <div>
        <FormButton type="submit" busy={formState.isSubmitting} className="w-full sm:w-auto">
          {t.submit}
        </FormButton>
      </div>
    </form>
  );
}
