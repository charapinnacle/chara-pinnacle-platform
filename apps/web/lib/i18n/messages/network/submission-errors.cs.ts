import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-errors";

export default {
  requirementCandidates: "Kandidáty se nepodařilo načíst",
  newSubmission: "Formulář předložení se nepodařilo načíst",
  partnerCandidates: "Vaše kandidáty se nepodařilo načíst",
  request: "Tuto žádost o předložení se nepodařilo načíst",
  requests: "Vaše žádosti o předložení se nepodařilo načíst",
} satisfies Translation<typeof en>;
