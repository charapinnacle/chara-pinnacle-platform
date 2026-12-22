import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-errors";

export default {
  requirementCandidates: "Die Kandidaten konnten nicht geladen werden",
  newSubmission: "Das Formular für den Kandidatenvorschlag konnte nicht geladen werden",
  partnerCandidates: "Ihre Kandidaten konnten nicht geladen werden",
  request: "Diese Vorschlagsanfrage konnte nicht geladen werden",
  requests: "Ihre Vorschlagsanfragen konnten nicht geladen werden",
} satisfies Translation<typeof en>;
