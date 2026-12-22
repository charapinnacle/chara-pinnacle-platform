import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-errors";

export default {
  requirementCandidates: "Nie udało się wczytać kandydatów",
  newSubmission: "Nie udało się wczytać formularza zgłoszenia",
  partnerCandidates: "Nie udało się wczytać twoich kandydatów",
  request: "Nie udało się wczytać tej prośby o zgłoszenie",
  requests: "Nie udało się wczytać twoich próśb o zgłoszenie",
} satisfies Translation<typeof en>;
