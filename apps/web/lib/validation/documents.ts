import type { Database } from "@chara-pinnacle/db-types";
import * as z from "zod";
import type { Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { documentFileMessages } from "@/lib/i18n/messages/worker/documents-files";
import { documentLabelMessages } from "@/lib/i18n/messages/worker/documents-labels";
import { parseDate } from "@/lib/validation/passport";

type DocumentType = Database["public"]["Enums"]["worker_document_type"];

// The same limits as the table constraints, the bucket and its policies; the database stays the authority.
export const DOCUMENT_BUCKET = "passport-documents";
const MAX_FILE_BYTES = 15_728_640;
const MAX_TITLE_LENGTH = 120;
const MAX_FILE_NAME_LENGTH = 100;
const CONTROL_CHARACTER = /[\p{Cc}\p{Zl}\p{Zp}]/u;

const documentTypes = ["cv", "certificate"] as const satisfies readonly DocumentType[];

export function documentTypeOptionsIn(lang: Locale): { value: (typeof documentTypes)[number]; label: string }[] {
  const labels = documentLabelMessages(lang).types;
  return documentTypes.map((value) => ({ value, label: labels[value] }));
}

const allowedFiles: Record<string, readonly string[]> = {
  "application/pdf": ["pdf"],
  "image/jpeg": ["jpg", "jpeg"],
  "image/png": ["png"],
};

export const acceptedExtensions = Object.values(allowedFiles)
  .flat()
  .map((extension) => `.${extension}`)
  .join(",");

// Every character outside A-Z, a-z, 0-9, dot, underscore and hyphen becomes an underscore, and the name keeps its
// extension within 100 characters. The result is what the storage path and file_name constraint accept.
export function sanitiseFileName(name: string): string {
  const safe = name.replace(/[^A-Za-z0-9._-]/g, "_");
  if (safe.length <= MAX_FILE_NAME_LENGTH) return safe;
  const dot = safe.lastIndexOf(".");
  const extension = dot === -1 ? "" : safe.slice(dot);
  return safe.slice(0, MAX_FILE_NAME_LENGTH - extension.length) + extension;
}

type FileInfo = { name: string; size: number; type: string };

// The check of an acceptable file, with its messages in the language of the page; checkFile is the English one, for the
// forms not yet translated.
export const checkFileIn = byLang((lang) => {
  const t = documentFileMessages(lang);
  return (context: z.core.ParsePayload<FileInfo>) => {
    const { name, size, type } = context.value;
    const extension = name.slice(name.lastIndexOf(".") + 1).toLowerCase();
    const issue = (message: string) => context.issues.push({ code: "custom", input: context.value, message });
    if (size === 0) issue(t.fileEmpty);
    else if (size > MAX_FILE_BYTES) issue(t.fileTooLarge);
    else if (!name.includes(".") || !allowedFiles[type]?.includes(extension)) issue(t.fileType);
  };
});

export const checkFile = checkFileIn("en");

// What the browser form and the Server Action both check. The form holds the chosen File and the action receives only its
// name, size and type, so one description of an acceptable file serves both. An expiry date belongs to a certificate; one
// typed before the type was changed to CV is dropped.
export const documentSchemas = byLang((lang) => {
  const t = documentFileMessages(lang);
  const titleSchema = z
    .string({ error: t.enterTitle })
    .trim()
    .min(1, { error: t.enterTitle })
    .max(MAX_TITLE_LENGTH, { error: t.titleTooLong(MAX_TITLE_LENGTH) })
    .refine((value) => !CONTROL_CHARACTER.test(value), { error: t.titleOneLine });
  const expiryText = z
    .string()
    .trim()
    .refine((value) => value === "" || parseDate(value) !== null, { error: t.validDate });
  const uploadFields = { title: titleSchema, expiresOn: expiryText };
  const check = checkFileIn(lang);

  return {
    renameFormSchema: z.object({ title: titleSchema }),
    uploadFormSchema: z.object({
      type: z.string({ error: t.chooseType }).refine((value) => documentTypes.some((type) => type === value), { error: t.chooseType }),
      ...uploadFields,
      file: z.instanceof(File, { error: t.chooseFile }).check(check),
    }),
    uploadSchema: z
      .object({
        type: z.enum(documentTypes, { error: t.chooseType }),
        ...uploadFields,
        file: z.object({ name: z.string(), size: z.number(), type: z.string() }, { error: t.chooseFile }).check(check),
      })
      .transform((value) => ({
        ...value,
        expiresOn: value.type === "certificate" && value.expiresOn !== "" ? value.expiresOn : null,
      })),
  };
});

// The English schemas, which the tests read.
export const { renameFormSchema, uploadFormSchema, uploadSchema } = documentSchemas("en");

export type RenameInput = z.input<typeof renameFormSchema>;
export type UploadFormInput = z.input<typeof uploadFormSchema>;
export type UploadInput = Omit<z.input<typeof uploadSchema>, "type"> & { type: string };

export const documentIdSchema = z.uuid();
