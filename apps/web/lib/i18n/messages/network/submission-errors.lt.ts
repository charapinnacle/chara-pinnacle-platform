import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-errors";

export default {
  requirementCandidates: "Nepavyko įkelti kandidatų",
  newSubmission: "Nepavyko įkelti kandidato pateikimo formos",
  partnerCandidates: "Nepavyko įkelti jūsų kandidatų",
  request: "Nepavyko įkelti šio prašymo pateikti kandidatūrą",
  requests: "Nepavyko įkelti jūsų prašymų pateikti kandidatūrą",
} satisfies Translation<typeof en>;
