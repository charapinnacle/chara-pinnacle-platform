import * as z from "zod";
import { defaultLocale, type Locale } from "@/lib/i18n/locale";
import { consentMessages } from "@/lib/i18n/messages/auth/consents";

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

// The stored title keeps its DRAFT: prefix (the legal pages show it); a form shows the plain title and a Draft badge.
export function displayTitle(title: string): string {
  return title.replace(DRAFT_PREFIX, "");
}

export function isDraftDocument(document: Pick<LegalDocumentSummary, "title" | "version">): boolean {
  return document.version === 0 || DRAFT_PREFIX.test(document.title);
}

// The placeholder wording of a draft says that it is a draft; a form shows the plain sentence until counsel's text is published.
// Counsel's wording is English, like the documents, so another language keeps the translated sentence.
export function ageConfirmationLabel(
  document: Pick<LegalDocumentSummary, "title" | "version">,
  wording: string | null,
  lang: Locale,
): string {
  return wording && !isDraftDocument(document) && lang === defaultLocale ? wording : consentMessages(lang).ageConfirmation;
}

export type AgreementPart = string | LegalDocumentSummary;

// The one box of the sign-up form (owner's decision, 9 Dec 2026): a single sentence that accepts the contracts, says the
// privacy notice was read and confirms the age, with each document as a part of its own so that the form can link it. A
// published age wording of counsel follows as a sentence of its own.
// Counsel's age wording is English, so another language uses its own sentence.
export function agreementParts(documents: readonly LegalDocumentSummary[], attestationWording: string | null, lang: Locale): AgreementPart[] {
  const t = consentMessages(lang).agreement;
  const titled = (list: LegalDocumentSummary[]) =>
    list.flatMap((document, index) => [...(index === 0 ? [] : [index === list.length - 1 ? t.and : t.listComma]), document]);
  const accepted = documents.filter((document) => document.slug !== NOTICE_SLUG && document.slug !== AGE_ATTESTATION_SLUG);
  const read = documents.filter((document) => document.slug === NOTICE_SLUG);
  const age = documents.find((document) => document.slug === AGE_ATTESTATION_SLUG);
  const ownWording = age && !isDraftDocument(age) && attestationWording && lang === defaultLocale ? attestationWording : null;
  const clauses: AgreementPart[][] = [];
  if (accepted.length > 0) clauses.push([t.accept, ...titled(accepted)]);
  if (read.length > 0) clauses.push([t.read, ...titled(read)]);
  if (age && !ownWording) clauses.push([t.age]);
  const parts = clauses.flatMap((clause, index) => [...(index === 0 ? [] : [index === clauses.length - 1 ? t.clauseAnd : t.clauseComma]), ...clause]);
  // A clause that opens the sentence starts with a capital letter.
  if (typeof parts[0] === "string") parts[0] = parts[0].charAt(0).toLocaleUpperCase(lang) + parts[0].slice(1);
  if (clauses.length > 0) parts.push(".");
  if (ownWording) parts.push(clauses.length > 0 ? ` ${ownWording}` : ownWording);
  return parts;
}

export function agreementText(parts: readonly AgreementPart[]): string {
  return parts.map((part) => (typeof part === "string" ? part : displayTitle(part.title))).join("");
}

// The sentence of the box that accepts one document, the title included: "I accept the Terms of Service".
export function consentLabel(document: Pick<LegalDocumentSummary, "slug" | "title">, lang: Locale): string {
  const t = consentMessages(lang);
  const title = displayTitle(document.title);
  return document.slug === NOTICE_SLUG ? t.readDocument(title) : t.acceptDocument(title);
}

export function consentMessage(document: Pick<LegalDocumentSummary, "slug" | "title">, lang: Locale): string {
  const t = consentMessages(lang);
  if (document.slug === AGE_ATTESTATION_SLUG) return t.ageRequired;
  const title = displayTitle(document.title);
  return document.slug === NOTICE_SLUG ? t.readRequired(title) : t.acceptRequired(title);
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

export function acceptedSchema(documents: readonly LegalDocumentSummary[], lang: Locale) {
  return z.object(
    Object.fromEntries(
      documents.map((document) => [
        document.slug,
        z
          .boolean({ error: consentMessage(document, lang) })
          .refine(Boolean, { error: consentMessage(document, lang) }),
      ]),
    ),
  );
}
