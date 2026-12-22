import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-present";

export default {
  contexts: {
    application: "Paraiška",
    candidate_submission: "Kandidatų pateikimas",
    requirement_invitation: "Kvietimas",
    partner_response: "Atsakymas",
    contact_request: "Kontakto užklausa",
    inquiry: "Užklausa",
    partner_inquiry: "Partnerio užklausa",
  },
  contextLinks: {
    application: "Atidaryti paraišką",
    candidate_submission: "Atidaryti kandidatų pateikimą",
    requirement_invitation: "Atidaryti poreikį",
    partner_response: "Atidaryti atsakymą",
    contact_request: "Atidaryti kontakto užklausą",
    inquiry: "Atidaryti užklausą",
    partner_inquiry: "Atidaryti užklausą",
  },
  openInvitation: "Atidaryti kvietimą",
  readOnly: {
    closedTitle: "Šis pokalbis uždarytas naujoms žinutėms",
    blockedByMeTitle: "Užblokavote šį pokalbį",
    blockedByMeNext: "Nė viena pusė negali siųsti žinučių, kol jo neatblokuosite. Istorija lieka čia.",
    blockedNext: "Vienas iš dalyvių jį uždarė. Istoriją vis dar galite skaityti.",
    suspendedTitle: "Naujų žinučių nėra, kol viena šio pokalbio organizacija sustabdyta",
    suspendedNext: "Žinutes vėl bus galima siųsti, kai organizacijos veikla bus atnaujinta. Istorija lieka čia.",
    workerClosedNext:
      "Pasitraukėte iš šio proceso arba uždarėte paskyrą. Norėdami susisiekti su darbdaviu, pateikite paraišką dar kartą. Istorija lieka čia.",
    organizationClosedNext: "Kandidatas pasitraukė arba uždarė paskyrą. Istoriją vis dar galite skaityti.",
  },
  you: "Jūs",
  deletedUser: "Ištrintas naudotojas",
  formerMember: "Buvęs narys",
} satisfies Translation<typeof en>;
