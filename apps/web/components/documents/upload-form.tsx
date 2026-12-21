"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast, toastError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { controlClassName } from "@/components/forms/control-class";
import { FormField, InputField } from "@/components/forms/form-field";
import { SelectField } from "@/components/forms/select-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { Input } from "@/components/ui/input";
import { startDocumentUpload } from "@/lib/actions/documents";
import { formatFileSize } from "@/lib/documents/presentation";
import { documentMessages } from "@/lib/i18n/messages/worker/documents";
import { useLang } from "@/lib/i18n/use-lang";
import { createLazyClient } from "@/lib/supabase/lazy-browser";
import { cn } from "@/lib/utils";
import { DOCUMENT_BUCKET, acceptedExtensions, documentSchemas, documentTypeOptionsIn, type UploadFormInput } from "@/lib/validation/documents";

type Outcome = { errors?: Record<string, string>; message?: string; uploaded?: string };

type UploadFormProps = {
  presetType: "cv" | "certificate";
  onChanged: () => void;
  onFailed: (documentId: string) => void;
  onCancel: () => void;
};

// Metadata first, then the bytes: the Server Action creates the row and the signed upload URL, and the browser sends the
// file straight to Storage, so no file passes through a Next.js request. The form opens when the person presses Upload CV
// or Add certificate, with that type chosen, and the focus goes to its first field. Pressing the other button while the
// form is open changes the type and keeps what was typed.
export function UploadForm({ presetType, onChanged, onFailed, onCancel }: UploadFormProps) {
  const lang = useLang();
  const t = documentMessages(lang);
  const emptyForm = { type: presetType, title: "", expiresOn: "" };
  const form = useForm<UploadFormInput>({ resolver: zodResolver(documentSchemas(lang).uploadFormSchema), defaultValues: emptyForm });
  const { submit } = useServerFormSubmit(form, { failureTitle: t.couldNotUpload });
  const [announcement, setAnnouncement] = useState("");
  const [fileKey, setFileKey] = useState(0);
  const { control, formState } = form;
  const type = useWatch({ control, name: "type" });

  useEffect(() => {
    form.setValue("type", presetType);
    form.setFocus("title");
  }, [form, presetType]);

  const onSubmit = form.handleSubmit(() =>
    submit(
      async (): Promise<Outcome> => {
        const { type: kind, title, expiresOn, file } = form.getValues();
        const supabase = await createLazyClient();
        const ticket = await startDocumentUpload({
          type: kind,
          title,
          expiresOn,
          file: { name: file.name, size: file.size, type: file.type },
        });
        if (!ticket.upload) {
          onChanged();
          return ticket;
        }
        const { documentId, path, token } = ticket.upload;
        const { error } = await supabase.storage
          .from(DOCUMENT_BUCKET)
          .uploadToSignedUrl(path, token, file, { contentType: file.type });
        if (error) onFailed(documentId);
        onChanged();
        if (error) return { message: t.sendFailed };
        return { uploaded: file.name };
      },
      (result) => {
        if (result.uploaded) {
          toast({ title: t.uploaded });
          setAnnouncement(t.uploadedAnnouncement(result.uploaded));
          form.reset(emptyForm);
          setFileKey((key) => key + 1);
        } else if (result.message) {
          toastError(t.couldNotUpload, result.message);
          setAnnouncement(result.message);
        }
      },
    ),
  );

  return (
    <form noValidate className="grid gap-5" onSubmit={onSubmit}>
      <SelectField control={control} name="type" label={t.columns.type} placeholder={t.chooseType} options={documentTypeOptionsIn(lang)} />
      <InputField control={control} name="title" label={t.columns.title} />
      {type === "certificate" ? (
        <InputField control={control} name="expiresOn" label={t.expiryOptional} type="date" />
      ) : null}
      <FormField control={control} name="file" label={t.file} description={t.fileHint}>
        {(field) => (
          <Input
            key={fileKey}
            type="file"
            id={field.id}
            name={field.name}
            ref={field.ref}
            accept={acceptedExtensions}
            aria-invalid={field["aria-invalid"]}
            aria-describedby={field["aria-describedby"]}
            className={cn("h-auto py-2.5", controlClassName)}
            onBlur={field.onBlur}
            onChange={(event) => {
              const file = event.target.files?.[0];
              field.onChange(file);
              setAnnouncement(file ? t.selectedFile(file.name, formatFileSize(file.size, lang)) : "");
            }}
          />
        )}
      </FormField>
      <p aria-live="polite" className="min-h-6 text-body text-muted-foreground">
        {announcement}
      </p>
      <div className="flex flex-wrap gap-3">
        <FormButton type="submit" busy={formState.isSubmitting} className="w-auto">
          {formState.isSubmitting ? t.uploading : t.upload}
        </FormButton>
        <FormButton type="button" variant="secondary" disabled={formState.isSubmitting} className="w-auto" onClick={onCancel}>
          {t.cancel}
        </FormButton>
      </div>
    </form>
  );
}
