import * as z from "zod";

export const AGE_ATTESTATION_SLUG = "age-18-plus";
// GDPR: a privacy notice is read, not agreed to; the other documents are contracts the user accepts.
const NOTICE_SLUG = "privacy-policy";

const consentEntrySchema = z.object({
  purpose: z.string().min(1).max(80),
  version: z.number().int().min(0).max(999_999_999),
});

export const consentEntriesSchema = z.array(consentEntrySchema).max(20);

export type ConsentEntry = z.infer<typeof consentEntrySchema>;

export type LegalDocumentSummary = {
  slug: string;
  title: string;
  version: number;
  publishedAt: string;
  changeSummary: string;
};

const DRAFT_PREFIX = /^DRAFT:\s*/i;

export const AGE_CONFIRMATION = "I confirm that I am at least 18 years old.";

// The stored title keeps its DRAFT: prefix (the legal pages show it); a form shows the plain title and a Draft badge.
export function displayTitle(title: string): string {
  return title.replace(DRAFT_PREFIX, "");
}

export function isDraftDocument(document: Pick<LegalDocumentSummary, "title" | "version">): boolean {
  return document.version === 0 || DRAFT_PREFIX.test(document.title);
}

// The placeholder wording of a draft says that it is a draft; a form shows the plain sentence until counsel's text is published.
export function ageConfirmationLabel(
  document: Pick<LegalDocumentSummary, "title" | "version">,
  wording: string | null,
): string {
  return wording && !isDraftDocument(document) ? wording : AGE_CONFIRMATION;
}

export const AGREEMENT_REQUIRED = "Accept the agreements to create an account.";

export type AgreementPart = string | LegalDocumentSummary;

// The one box of the sign-up form (owner's decision, 9 Dec 2026): a single sentence that accepts the contracts, says the
// privacy notice was read and confirms the age, with each document as a part of its own so that the form can link it. A
// published age wording of counsel follows as a sentence of its own.
export function agreementParts(documents: readonly LegalDocumentSummary[], attestationWording: string | null): AgreementPart[] {
  const titled = (list: LegalDocumentSummary[]) =>
    list.flatMap((document, index) => [index === 0 ? "the " : index === list.length - 1 ? " and the " : ", the ", document]);
  const accepted = documents.filter((document) => document.slug !== NOTICE_SLUG && document.slug !== AGE_ATTESTATION_SLUG);
  const read = documents.filter((document) => document.slug === NOTICE_SLUG);
  const age = documents.find((document) => document.slug === AGE_ATTESTATION_SLUG);
  const ownWording = age && !isDraftDocument(age) && attestationWording ? attestationWording : null;
  const clauses: AgreementPart[][] = [];
  if (accepted.length > 0) clauses.push(["I accept ", ...titled(accepted)]);
  if (read.length > 0) clauses.push(["I have read ", ...titled(read)]);
  if (age && !ownWording) clauses.push([AGE_CONFIRMATION.replace(/\.$/, "")]);
  const parts = clauses.flatMap((clause, index) => [...(index === 0 ? [] : [index === clauses.length - 1 ? ", and " : ", "]), ...clause]);
  if (clauses.length > 0) parts.push(".");
  if (ownWording) parts.push(clauses.length > 0 ? ` ${ownWording}` : ownWording);
  return parts;
}

export function agreementText(parts: readonly AgreementPart[]): string {
  return parts.map((part) => (typeof part === "string" ? part : displayTitle(part.title))).join("");
}

export const DOCUMENT_CHANGED =
  "A legal document has changed. Reload the page to see the current version.";

export function consentVerb(slug: string): string {
  return slug === NOTICE_SLUG ? "I have read the" : "I accept the";
}

export function consentMessage(
  document: Pick<LegalDocumentSummary, "slug" | "title">,
): string {
  if (document.slug === AGE_ATTESTATION_SLUG) return "Confirm that you are 18 or older to create an account.";
  const title = displayTitle(document.title);
  return document.slug === NOTICE_SLUG ? `Confirm that you have read the ${title} to continue.` : `Accept the ${title} to continue.`;
}

export function unacceptedDocuments(
  documents: readonly LegalDocumentSummary[],
  entries: readonly ConsentEntry[],
): LegalDocumentSummary[] {
  return documents.filter(
    (document) =>
      !entries.some(
        (entry) =>
          entry.purpose === document.slug && entry.version === document.version,
      ),
  );
}

export function acceptedSchema(documents: readonly LegalDocumentSummary[]) {
  return z.object(
    Object.fromEntries(
      documents.map((document) => [
        document.slug,
        z
          .boolean({ error: consentMessage(document) })
          .refine(Boolean, { error: consentMessage(document) }),
      ]),
    ),
  );
}
